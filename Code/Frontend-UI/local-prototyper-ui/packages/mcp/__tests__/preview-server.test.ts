import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import http from "node:http";
import { PreviewServer } from "../src/preview/server.js";
import { writeSession, appendEvent } from "../src/session/ipc.js";
import type { DesignSession, SessionEvent } from "../src/session/types.js";
import { DEFAULT_SPEC, DEFAULT_THEME } from "../src/session/types.js";

let tmpDir: string;
let server: PreviewServer;
let port: number;

/** Make an HTTP request and return status, headers, and body. */
function request(urlPath: string): Promise<{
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

/** Create a mock session on disk. */
function createMockSession(
  id: string,
  name: string,
  overrides?: Partial<DesignSession>,
): DesignSession {
  const session: DesignSession = {
    id,
    name,
    spec: structuredClone(DEFAULT_SPEC),
    theme: { ...DEFAULT_THEME },
    themeCSS: ":root { --primary: 44% 0.24 264; }",
    revision: 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    history: [],
    ...overrides,
  };
  writeSession(tmpDir, session);
  return session;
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

/** Small delay helper. */
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Connect an SSE client, wait for the `:connected` comment,
 * then call `onConnected` — and resolve with all collected data
 * once `predicate(allData)` returns true, or reject on timeout.
 */
function connectAndWait(
  sessionId: string,
  opts: {
    onConnected: () => void;
    predicate: (allData: string) => boolean;
    timeoutMs?: number;
  },
): Promise<string> {
  const { onConnected, predicate, timeoutMs = 10_000 } = opts;
  return new Promise((resolve, reject) => {
    const events: string[] = [];
    let connected = false;

    const req = http.get(
      `http://localhost:${port}/events?session=${sessionId}`,
      (res) => {
        res.on("data", (chunk: Buffer) => {
          const text = chunk.toString();
          events.push(text);

          if (!connected && text.includes(":connected")) {
            connected = true;
            onConnected();
          }

          const allData = events.join("");
          if (predicate(allData)) {
            req.destroy();
            resolve(allData);
          }
        });
      },
    );
    req.on("error", (err) => {
      if ((err as NodeJS.ErrnoException).code !== "ECONNRESET") {
        reject(err);
      }
    });
    setTimeout(() => {
      req.destroy();
      reject(new Error("Timeout waiting for SSE event"));
    }, timeoutMs);
  });
}

describe("PreviewServer", () => {
  beforeEach(async () => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "prototyper-preview-test-"));
    port = await getRandomPort();
    server = new PreviewServer({ sessionsDir: tmpDir, port });
    await server.start(port);
  });

  afterEach(() => {
    server.stop();
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  // -------------------------------------------------------------------------
  // Static routes
  // -------------------------------------------------------------------------

  it("GET / returns HTML page", async () => {
    const res = await request("/");
    expect(res.status).toBe(200);
    expect(res.headers["content-type"]).toContain("text/html");
    expect(res.body).toContain("<!DOCTYPE html>");
    expect(res.body).toContain("Prototyper Live Canvas");
    expect(res.body).toContain("prototyper-ui.com/design");
  });

  it("GET /index.html returns HTML page", async () => {
    const res = await request("/index.html");
    expect(res.status).toBe(200);
    expect(res.headers["content-type"]).toContain("text/html");
  });

  it("GET /health returns ok", async () => {
    const res = await request("/health");
    expect(res.status).toBe(200);
    const data = JSON.parse(res.body);
    expect(data.ok).toBe(true);
    expect(typeof data.sessions).toBe("number");
    expect(typeof data.connections).toBe("number");
  });

  it("GET /unknown returns 404", async () => {
    const res = await request("/unknown");
    expect(res.status).toBe(404);
  });

  // -------------------------------------------------------------------------
  // Session API
  // -------------------------------------------------------------------------

  it("GET /api/session/:id returns session metadata", async () => {
    const session = createMockSession("test-sess-1", "My Design");
    const res = await request("/api/session/test-sess-1");
    expect(res.status).toBe(200);
    const data = JSON.parse(res.body);
    expect(data.id).toBe("test-sess-1");
    expect(data.name).toBe("My Design");
    expect(data.revision).toBe(1);
    expect(data.componentCount).toBe(Object.keys(session.spec.elements).length);
  });

  it("GET /api/session/:id returns 404 for unknown", async () => {
    const res = await request("/api/session/nonexistent");
    expect(res.status).toBe(404);
    const data = JSON.parse(res.body);
    expect(data.error).toBe("Session not found");
  });

  it("GET /api/spec/:id returns spec JSON", async () => {
    createMockSession("spec-test", "Spec Test");
    const res = await request("/api/spec/spec-test");
    expect(res.status).toBe(200);
    const spec = JSON.parse(res.body);
    expect(spec.root).toBe("container");
    expect(spec.elements).toBeDefined();
    expect(spec.elements.container).toBeDefined();
  });

  it("GET /api/spec/:id returns 404 for unknown", async () => {
    const res = await request("/api/spec/nonexistent");
    expect(res.status).toBe(404);
  });

  it("GET /api/theme/:id returns theme + CSS", async () => {
    createMockSession("theme-test", "Theme Test");
    const res = await request("/api/theme/theme-test");
    expect(res.status).toBe(200);
    const data = JSON.parse(res.body);
    expect(data.theme).toBeDefined();
    expect(data.theme.hue).toBe(DEFAULT_THEME.hue);
    expect(data.css).toContain("--primary");
  });

  it("GET /api/theme/:id returns 404 for unknown", async () => {
    const res = await request("/api/theme/nonexistent");
    expect(res.status).toBe(404);
  });

  // -------------------------------------------------------------------------
  // SSE
  // -------------------------------------------------------------------------

  it("GET /events?session=:id returns SSE stream", async () => {
    createMockSession("sse-test", "SSE Test");

    const result = await new Promise<{
      status: number;
      headers: Record<string, string>;
      initialData: string;
    }>((resolve, reject) => {
      const req = http.get(
        `http://localhost:${port}/events?session=sse-test`,
        (res) => {
          let data = "";
          res.on("data", (chunk) => {
            data += chunk;
            if (data.includes(":connected")) {
              req.destroy();
              resolve({
                status: res.statusCode!,
                headers: res.headers as Record<string, string>,
                initialData: data,
              });
            }
          });
        },
      );
      req.on("error", (err) => {
        if ((err as NodeJS.ErrnoException).code !== "ECONNRESET") {
          reject(err);
        }
      });
      setTimeout(() => {
        req.destroy();
        reject(new Error("Timeout waiting for SSE connection"));
      }, 5000);
    });

    expect(result.status).toBe(200);
    expect(result.headers["content-type"]).toBe("text/event-stream");
    expect(result.headers["cache-control"]).toBe("no-cache");
    expect(result.initialData).toContain(":connected");
  });

  it("GET /events without session returns 400", async () => {
    const res = await request("/events");
    expect(res.status).toBe(400);
    expect(res.body).toContain("Missing session parameter");
  });

  it("SSE receives spec.updated event", async () => {
    const sessionId = "sse-spec-test";
    createMockSession(sessionId, "SSE Spec");

    const allData = await connectAndWait(sessionId, {
      onConnected: () => {
        // Update session on disk so the server reads the latest spec
        createMockSession(sessionId, "SSE Spec", { revision: 2 });
        // Small delay to let watcher set up, then append the event
        setTimeout(() => {
          appendEvent(tmpDir, {
            type: "spec.updated",
            sessionId,
            revision: 2,
            timestamp: new Date().toISOString(),
          });
        }, 200);
      },
      predicate: (data) => data.includes("event: spec.updated"),
    });

    expect(allData).toContain("event: spec.updated");
    expect(allData).toContain('"revision":2');
  });

  it("SSE receives theme.updated event", async () => {
    const sessionId = "sse-theme-test";
    createMockSession(sessionId, "SSE Theme");

    const allData = await connectAndWait(sessionId, {
      onConnected: () => {
        createMockSession(sessionId, "SSE Theme", {
          revision: 3,
          themeCSS: ":root { --primary: 50% 0.3 200; }",
        });
        setTimeout(() => {
          appendEvent(tmpDir, {
            type: "theme.updated",
            sessionId,
            revision: 3,
            timestamp: new Date().toISOString(),
          });
        }, 200);
      },
      predicate: (data) => data.includes("event: theme.updated"),
    });

    expect(allData).toContain("event: theme.updated");
    expect(allData).toContain('"revision":3');
  });

  it("SSE receives session.closed event", async () => {
    const sessionId = "sse-close-test";
    createMockSession(sessionId, "SSE Close");

    const allData = await connectAndWait(sessionId, {
      onConnected: () => {
        setTimeout(() => {
          appendEvent(tmpDir, {
            type: "session.closed",
            sessionId,
            revision: 1,
            timestamp: new Date().toISOString(),
          });
        }, 200);
      },
      predicate: (data) => data.includes("event: session.closed"),
    });

    expect(allData).toContain("event: session.closed");
  });

  it("multiple SSE clients receive same event", async () => {
    const sessionId = "sse-multi-test";
    createMockSession(sessionId, "SSE Multi");

    // Helper to connect a single SSE client
    function connectClient(): Promise<{
      req: http.ClientRequest;
      events: string[];
      connected: Promise<void>;
    }> {
      const events: string[] = [];
      let resolveConnected: () => void;
      const connected = new Promise<void>((res) => (resolveConnected = res));

      const req = http.get(
        `http://localhost:${port}/events?session=${sessionId}`,
        (res) => {
          res.on("data", (chunk: Buffer) => {
            const text = chunk.toString();
            events.push(text);
            if (text.includes(":connected")) resolveConnected();
          });
        },
      );
      req.on("error", () => {
        /* ignore ECONNRESET */
      });

      return Promise.resolve({ req, events, connected });
    }

    const client1 = await connectClient();
    const client2 = await connectClient();

    // Wait for both to connect
    await Promise.all([client1.connected, client2.connected]);

    // Give the file watcher time to set up
    await delay(200);

    // Update session and write event
    createMockSession(sessionId, "SSE Multi", { revision: 5 });
    appendEvent(tmpDir, {
      type: "spec.updated",
      sessionId,
      revision: 5,
      timestamp: new Date().toISOString(),
    });

    // Wait for events to arrive via file watcher
    await delay(1000);

    client1.req.destroy();
    client2.req.destroy();

    const data1 = client1.events.join("");
    const data2 = client2.events.join("");

    expect(data1).toContain("event: spec.updated");
    expect(data2).toContain("event: spec.updated");
  });

  // -------------------------------------------------------------------------
  // Health endpoint
  // -------------------------------------------------------------------------

  it("health reports correct session count", async () => {
    const res1 = await request("/health");
    const data1 = JSON.parse(res1.body);
    expect(data1.sessions).toBe(0);

    createMockSession("health-1", "Health 1");
    createMockSession("health-2", "Health 2");

    const res2 = await request("/health");
    const data2 = JSON.parse(res2.body);
    expect(data2.sessions).toBe(2);
  });

  it("CORS headers are present", async () => {
    const res = await request("/health");
    expect(res.headers["access-control-allow-origin"]).toBe("*");
  });

  it("session metadata includes componentCount", async () => {
    createMockSession("count-test", "Component Count");
    const res = await request("/api/session/count-test");
    const data = JSON.parse(res.body);
    // DEFAULT_SPEC has container + heading = 2 elements
    expect(data.componentCount).toBe(2);
  });
});
