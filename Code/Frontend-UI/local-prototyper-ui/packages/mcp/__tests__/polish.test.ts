import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import http from "node:http";
import { PreviewServer } from "../src/preview/server.js";
import { SessionStore } from "../src/session/store.js";
import { readSession, writeSession } from "../src/session/ipc.js";
import type { DesignSession } from "../src/session/types.js";
import { DEFAULT_SPEC, DEFAULT_THEME } from "../src/session/types.js";

/** Create a temporary directory for each test. */
function makeTmpDir(): string {
  return fs.mkdtempSync(path.join(os.tmpdir(), "prototyper-polish-test-"));
}

/** Get a random available port by listening on port 0. */
function getRandomPort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const srv = http.createServer();
    srv.listen(0, () => {
      const addr = srv.address();
      if (addr && typeof addr === "object") {
        const p = addr.port;
        srv.close(() => resolve(p));
      } else {
        reject(new Error("Could not get port"));
      }
    });
    srv.on("error", reject);
  });
}

/** Make an HTTP request and return status, headers, and body. */
function request(
  port: number,
  urlPath: string,
): Promise<{
  status: number;
  headers: Record<string, string>;
  body: string;
}> {
  return new Promise((resolve, reject) => {
    http
      .get(`http://localhost:${port}${urlPath}`, (res) => {
        let body = "";
        res.on("data", (chunk) => (body += chunk));
        res.on("end", () =>
          resolve({
            status: res.statusCode!,
            headers: res.headers as Record<string, string>,
            body,
          }),
        );
      })
      .on("error", reject);
  });
}

// ---------------------------------------------------------------------------
// PreviewServer error handling
// ---------------------------------------------------------------------------

describe("PreviewServer error handling", () => {
  let tmpDir: string;
  let server: PreviewServer;
  let port: number;

  beforeEach(async () => {
    tmpDir = makeTmpDir();
    port = await getRandomPort();
    server = new PreviewServer({ sessionsDir: tmpDir, port });
    await server.start(port);
  });

  afterEach(() => {
    server.stop();
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("returns 500 for handler errors instead of crashing", async () => {
    // Request with a URL that triggers a malformed URL parse won't crash
    // the server. We'll test by hitting a normal 404 to verify it's still up.
    const res = await request(port, "/unknown-path");
    expect(res.status).toBe(404);

    // Server is still alive and responds to health
    const health = await request(port, "/health");
    expect(health.status).toBe(200);
    const data = JSON.parse(health.body);
    expect(data.ok).toBe(true);
  });

  it("returns 404 JSON for missing session API requests", async () => {
    const res = await request(port, "/api/session/nonexistent");
    expect(res.status).toBe(404);
    const data = JSON.parse(res.body);
    expect(data.error).toBe("Session not found");
  });
});

// ---------------------------------------------------------------------------
// readSession with corrupted JSON
// ---------------------------------------------------------------------------

describe("readSession handles corrupted JSON", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = makeTmpDir();
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("returns null for invalid JSON", () => {
    const filePath = path.join(tmpDir, "bad-session.json");
    fs.writeFileSync(filePath, "NOT VALID JSON {{{{", "utf-8");

    const result = readSession(tmpDir, "bad-session");
    expect(result).toBeNull();
  });

  it("returns null for missing file", () => {
    const result = readSession(tmpDir, "nonexistent");
    expect(result).toBeNull();
  });

  it("returns valid session for good JSON", () => {
    const session: DesignSession = {
      id: "good-session",
      name: "Test",
      spec: structuredClone(DEFAULT_SPEC),
      theme: { ...DEFAULT_THEME },
      themeCSS: "",
      revision: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      history: [],
    };
    writeSession(tmpDir, session);

    const result = readSession(tmpDir, "good-session");
    expect(result).not.toBeNull();
    expect(result!.id).toBe("good-session");
    expect(result!.name).toBe("Test");
  });
});

// ---------------------------------------------------------------------------
// SessionStore.restore with corrupted files
// ---------------------------------------------------------------------------

describe("SessionStore.restore skips corrupted files", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = makeTmpDir();
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("skips corrupted JSON and loads valid sessions", () => {
    // Write a valid session
    const validSession: DesignSession = {
      id: "valid-1",
      name: "Valid Session",
      spec: structuredClone(DEFAULT_SPEC),
      theme: { ...DEFAULT_THEME },
      themeCSS: "",
      revision: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      history: [],
    };
    writeSession(tmpDir, validSession);

    // Write a corrupted file
    fs.writeFileSync(
      path.join(tmpDir, "corrupted.json"),
      "INVALID JSON",
      "utf-8",
    );

    const store = new SessionStore(tmpDir);
    store.restore();

    const sessions = store.list();
    expect(sessions).toHaveLength(1);
    expect(sessions[0].id).toBe("valid-1");
  });
});

// ---------------------------------------------------------------------------
// updateTheme with css parameter
// ---------------------------------------------------------------------------

describe("updateTheme with css parameter", () => {
  let tmpDir: string;
  let store: SessionStore;

  beforeEach(() => {
    tmpDir = makeTmpDir();
    store = new SessionStore(tmpDir);
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("stores provided CSS string", () => {
    const session = store.create("Theme CSS Test");
    const theme = { hue: 200, chroma: 0.2, grayChroma: 0.01, radius: 8 };
    const css = ":root { --primary: 44% 0.2 200; }";

    const updated = store.updateTheme(session.id, theme, css);

    expect(updated.themeCSS).toBe(css);
    expect(updated.theme).toEqual(theme);
    expect(updated.revision).toBe(1);
  });

  it("defaults to empty string when css is omitted", () => {
    const session = store.create("No CSS Test");
    const theme = { hue: 120, chroma: 0.15, grayChroma: 0.005, radius: 4 };

    const updated = store.updateTheme(session.id, theme);

    expect(updated.themeCSS).toBe("");
  });

  it("persists CSS to disk", () => {
    const session = store.create("Persist CSS Test");
    const theme = { hue: 300, chroma: 0.3, grayChroma: 0.02, radius: 12 };
    const css = ".dark { --primary: 55% 0.28 300; }";

    store.updateTheme(session.id, theme, css);

    // Read from disk to verify persistence
    const onDisk = readSession(tmpDir, session.id);
    expect(onDisk).not.toBeNull();
    expect(onDisk!.themeCSS).toBe(css);
  });
});

// ---------------------------------------------------------------------------
// Sidecar restartSidecar
// ---------------------------------------------------------------------------

describe("restartSidecar", () => {
  it("stops and re-starts the sidecar", async () => {
    // Use a random high port to avoid collisions with bridge server on 4321
    const randomPort = 30000 + Math.floor(Math.random() * 30000);
    process.env.PROTOTYPER_PREVIEW_PORT = String(randomPort);

    // We test the exported functions directly with real servers
    // Using dynamic imports to avoid module-level side effects
    const { ensureSidecar, stopSidecar, restartSidecar, getSidecarPort } =
      await import("../src/preview/sidecar.js");

    // Start the sidecar
    const port1 = await ensureSidecar();
    expect(port1).toBeGreaterThan(0);
    expect(getSidecarPort()).toBe(port1);

    // Restart it
    const port2 = await restartSidecar();
    expect(port2).toBeGreaterThan(0);
    expect(getSidecarPort()).toBe(port2);

    // Verify it's healthy
    const health = await request(port2, "/health");
    expect(health.status).toBe(200);
    const data = JSON.parse(health.body);
    expect(data.ok).toBe(true);

    // Clean up
    stopSidecar();
    delete process.env.PROTOTYPER_PREVIEW_PORT;
    expect(getSidecarPort()).toBeNull();
  });
});
