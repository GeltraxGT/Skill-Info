import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import http from "node:http";
import { PreviewServer } from "../src/preview/server.js";
import { SessionStore } from "../src/session/store.js";
import { writeSession, appendEvent } from "../src/session/ipc.js";
import type {
  DesignSession,
  SessionEvent,
  Spec,
} from "../src/session/types.js";
import { DEFAULT_SPEC, DEFAULT_THEME } from "../src/session/types.js";

let tmpDir: string;
let server: PreviewServer;
let port: number;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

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

/** Polling helper — waits until condition is true or throws on timeout. */
async function waitFor(
  condition: () => boolean,
  timeout = 3000,
  interval = 50,
): Promise<void> {
  const start = Date.now();
  while (!condition()) {
    if (Date.now() - start > timeout) throw new Error("waitFor timed out");
    await new Promise((r) => setTimeout(r, interval));
  }
}

/** Small delay helper. */
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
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
    revision: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    history: [],
    ...overrides,
  };
  writeSession(tmpDir, session);
  return session;
}

/** Make an HTTP request and return status + body. */
function request(urlPath: string): Promise<{ status: number; body: string }> {
  return new Promise((resolve, reject) => {
    http
      .get(`http://localhost:${port}${urlPath}`, (res) => {
        let body = "";
        res.on("data", (chunk) => (body += chunk));
        res.on("end", () => resolve({ status: res.statusCode!, body }));
      })
      .on("error", reject);
  });
}

/**
 * Connect an SSE client and collect events.
 * Waits for the :connected comment before resolving.
 * Returns the events array (mutated as events arrive) and a close function.
 */
function connectSSE(sessionId: string): Promise<{
  events: Array<{ type: string; data: string }>;
  close: () => void;
}> {
  return new Promise((resolve, reject) => {
    const events: Array<{ type: string; data: string }> = [];
    const req = http.get(
      `http://localhost:${port}/events?session=${sessionId}`,
      (res) => {
        let buffer = "";
        res.on("data", (chunk: Buffer) => {
          buffer += chunk.toString();
          // Parse SSE events from buffer
          const parts = buffer.split("\n\n");
          buffer = parts.pop() || "";
          for (const part of parts) {
            if (part.startsWith(":")) continue; // comment/keepalive
            const lines = part.split("\n");
            let type = "";
            let data = "";
            for (const line of lines) {
              if (line.startsWith("event: ")) type = line.slice(7);
              if (line.startsWith("data: ")) data = line.slice(6);
            }
            if (type && data) events.push({ type, data });
          }
        });

        // Wait a bit for connection to fully establish
        setTimeout(() => resolve({ events, close: () => req.destroy() }), 150);
      },
    );
    req.on("error", (err) => {
      if ((err as NodeJS.ErrnoException).code !== "ECONNRESET") {
        reject(err);
      }
    });
    setTimeout(() => {
      req.destroy();
      reject(new Error("Timeout connecting SSE"));
    }, 5000);
  });
}

// ---------------------------------------------------------------------------
// Test suite
// ---------------------------------------------------------------------------

describe("E2E SSE Delivery", () => {
  beforeEach(async () => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "e2e-sse-delivery-"));
    port = await getRandomPort();
    server = new PreviewServer({ sessionsDir: tmpDir, port });
    await server.start(port);
  });

  afterEach(() => {
    server.stop();
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  // -------------------------------------------------------------------------
  // 1. SSE client receives spec.updated
  // -------------------------------------------------------------------------

  it("SSE client receives spec.updated when store updates spec", async () => {
    const sessionId = "sse-spec-1";
    createMockSession(sessionId, "SSE Spec Test");

    const { events, close } = await connectSSE(sessionId);

    // Wait for watcher to set up
    await delay(200);

    // Update the session on disk and append event
    const updatedSpec: Spec = {
      root: "wrapper",
      elements: { wrapper: { type: "Box", props: { className: "flex" } } },
    };
    createMockSession(sessionId, "SSE Spec Test", {
      spec: updatedSpec,
      revision: 1,
    });
    appendEvent(tmpDir, {
      type: "spec.updated",
      sessionId,
      revision: 1,
      timestamp: new Date().toISOString(),
    });

    await waitFor(() => events.some((e) => e.type === "spec.updated"));
    close();

    const specEvent = events.find((e) => e.type === "spec.updated");
    expect(specEvent).toBeDefined();
    const data = JSON.parse(specEvent!.data);
    expect(data.revision).toBe(1);
    expect(data.spec.root).toBe("wrapper");
  });

  // -------------------------------------------------------------------------
  // 2. SSE client receives theme.updated
  // -------------------------------------------------------------------------

  it("SSE client receives theme.updated when store updates theme", async () => {
    const sessionId = "sse-theme-1";
    createMockSession(sessionId, "SSE Theme Test");

    const { events, close } = await connectSSE(sessionId);
    await delay(200);

    createMockSession(sessionId, "SSE Theme Test", {
      revision: 1,
      theme: { hue: 200, chroma: 0.15, grayChroma: 0.01, radius: 8 },
      themeCSS: ":root { --primary: 200; }",
    });
    appendEvent(tmpDir, {
      type: "theme.updated",
      sessionId,
      revision: 1,
      timestamp: new Date().toISOString(),
    });

    await waitFor(() => events.some((e) => e.type === "theme.updated"));
    close();

    const themeEvent = events.find((e) => e.type === "theme.updated");
    expect(themeEvent).toBeDefined();
    const data = JSON.parse(themeEvent!.data);
    expect(data.revision).toBe(1);
    expect(data.theme.hue).toBe(200);
  });

  // -------------------------------------------------------------------------
  // 3. SSE client receives session.closed
  // -------------------------------------------------------------------------

  it("SSE client receives session.closed when store closes session", async () => {
    const sessionId = "sse-close-1";
    createMockSession(sessionId, "SSE Close Test");

    const { events, close } = await connectSSE(sessionId);
    await delay(200);

    appendEvent(tmpDir, {
      type: "session.closed",
      sessionId,
      revision: 0,
      timestamp: new Date().toISOString(),
    });

    await waitFor(() => events.some((e) => e.type === "session.closed"));
    close();

    const closeEvent = events.find((e) => e.type === "session.closed");
    expect(closeEvent).toBeDefined();
  });

  // -------------------------------------------------------------------------
  // 4. Multiple rapid events delivered in order
  // -------------------------------------------------------------------------

  it("multiple rapid events delivered in order", async () => {
    const sessionId = "sse-rapid-1";
    createMockSession(sessionId, "SSE Rapid Test");

    const { events, close } = await connectSSE(sessionId);
    await delay(200);

    // Write 5 spec updates rapidly
    for (let i = 1; i <= 5; i++) {
      createMockSession(sessionId, "SSE Rapid Test", {
        revision: i,
        spec: {
          root: "el",
          elements: { el: { type: "Box", props: { step: i } } },
        },
      });
      appendEvent(tmpDir, {
        type: "spec.updated",
        sessionId,
        revision: i,
        timestamp: new Date().toISOString(),
      });
    }

    await waitFor(
      () => events.filter((e) => e.type === "spec.updated").length >= 5,
      5000,
    );
    close();

    const specEvents = events.filter((e) => e.type === "spec.updated");
    expect(specEvents).toHaveLength(5);

    // Verify order by revision
    for (let i = 0; i < specEvents.length; i++) {
      const data = JSON.parse(specEvents[i].data);
      expect(data.revision).toBe(i + 1);
    }
  });

  // -------------------------------------------------------------------------
  // 5. SSE event contains correct spec data
  // -------------------------------------------------------------------------

  it("SSE event contains correct spec data", async () => {
    const sessionId = "sse-specdata-1";
    const spec: Spec = {
      root: "card",
      elements: {
        card: {
          type: "Card",
          props: { className: "p-6" },
          children: ["heading"],
        },
        heading: {
          type: "Heading",
          props: { level: 2, children: "Hello" },
        },
      },
    };
    createMockSession(sessionId, "SSE Spec Data", { spec, revision: 1 });

    const { events, close } = await connectSSE(sessionId);
    await delay(200);

    appendEvent(tmpDir, {
      type: "spec.updated",
      sessionId,
      revision: 1,
      timestamp: new Date().toISOString(),
    });

    await waitFor(() => events.some((e) => e.type === "spec.updated"));
    close();

    const specEvent = events.find((e) => e.type === "spec.updated")!;
    const data = JSON.parse(specEvent.data);
    expect(data.spec.root).toBe("card");
    expect(data.spec.elements.card.type).toBe("Card");
    expect(data.spec.elements.heading.props.children).toBe("Hello");
  });

  // -------------------------------------------------------------------------
  // 6. SSE event contains correct theme data
  // -------------------------------------------------------------------------

  it("SSE event contains correct theme data", async () => {
    const sessionId = "sse-themedata-1";
    const themeCSS = ":root { --primary: 55% 0.2 200; }";
    createMockSession(sessionId, "SSE Theme Data", {
      revision: 1,
      theme: { hue: 200, chroma: 0.2, grayChroma: 0.01, radius: 12 },
      themeCSS,
    });

    const { events, close } = await connectSSE(sessionId);
    await delay(200);

    appendEvent(tmpDir, {
      type: "theme.updated",
      sessionId,
      revision: 1,
      timestamp: new Date().toISOString(),
    });

    await waitFor(() => events.some((e) => e.type === "theme.updated"));
    close();

    const themeEvent = events.find((e) => e.type === "theme.updated")!;
    const data = JSON.parse(themeEvent.data);
    expect(data.theme.hue).toBe(200);
    expect(data.theme.radius).toBe(12);
    expect(data.css).toContain("--primary");
  });

  // -------------------------------------------------------------------------
  // 7. Two SSE clients for same session both receive events
  // -------------------------------------------------------------------------

  it("two SSE clients for same session both receive events", async () => {
    const sessionId = "sse-multi-1";
    createMockSession(sessionId, "SSE Multi Test");

    const client1 = await connectSSE(sessionId);
    const client2 = await connectSSE(sessionId);
    await delay(200);

    createMockSession(sessionId, "SSE Multi Test", { revision: 1 });
    appendEvent(tmpDir, {
      type: "spec.updated",
      sessionId,
      revision: 1,
      timestamp: new Date().toISOString(),
    });

    await waitFor(
      () =>
        client1.events.some((e) => e.type === "spec.updated") &&
        client2.events.some((e) => e.type === "spec.updated"),
    );

    client1.close();
    client2.close();

    expect(client1.events.some((e) => e.type === "spec.updated")).toBe(true);
    expect(client2.events.some((e) => e.type === "spec.updated")).toBe(true);
  });

  // -------------------------------------------------------------------------
  // 8. SSE client for session A doesn't receive session B events
  // -------------------------------------------------------------------------

  it("SSE client for session A does not receive session B events", async () => {
    const sessionA = "sse-iso-a";
    const sessionB = "sse-iso-b";
    createMockSession(sessionA, "SSE Iso A");
    createMockSession(sessionB, "SSE Iso B");

    const clientA = await connectSSE(sessionA);
    await delay(200);

    // Update session B only
    createMockSession(sessionB, "SSE Iso B", { revision: 1 });
    appendEvent(tmpDir, {
      type: "spec.updated",
      sessionId: sessionB,
      revision: 1,
      timestamp: new Date().toISOString(),
    });

    // Wait a bit and verify A got nothing
    await delay(500);

    clientA.close();
    expect(
      clientA.events.filter((e) => e.type === "spec.updated"),
    ).toHaveLength(0);
  });

  // -------------------------------------------------------------------------
  // 9. SSE reconnection gets current state via REST API
  // -------------------------------------------------------------------------

  it("SSE reconnection gets current state via REST API", async () => {
    const sessionId = "sse-reconnect-1";
    const originalSpec: Spec = {
      root: "box",
      elements: { box: { type: "Box", props: { version: 1 } } },
    };
    createMockSession(sessionId, "SSE Reconnect", {
      spec: originalSpec,
      revision: 1,
    });

    // Connect, then disconnect
    const { close } = await connectSSE(sessionId);
    close();

    // Update the session while disconnected
    const updatedSpec: Spec = {
      root: "box",
      elements: { box: { type: "Box", props: { version: 2 } } },
    };
    createMockSession(sessionId, "SSE Reconnect", {
      spec: updatedSpec,
      revision: 2,
    });

    // "Reconnect" by fetching current state via REST
    const res = await request(`/api/spec/${sessionId}`);
    expect(res.status).toBe(200);
    const spec = JSON.parse(res.body);
    expect(spec.root).toBe("box");
    expect(spec.elements.box.props.version).toBe(2);
  });

  // -------------------------------------------------------------------------
  // 10. Health endpoint reflects active sessions
  // -------------------------------------------------------------------------

  it("health endpoint reflects active sessions", async () => {
    // Initially no sessions
    const res1 = await request("/health");
    const data1 = JSON.parse(res1.body);
    expect(data1.ok).toBe(true);
    expect(data1.sessions).toBe(0);

    // Create two sessions on disk
    createMockSession("health-1", "Health 1");
    createMockSession("health-2", "Health 2");

    const res2 = await request("/health");
    const data2 = JSON.parse(res2.body);
    expect(data2.sessions).toBe(2);
  });

  // -------------------------------------------------------------------------
  // 11. SSE connection count tracked correctly
  // -------------------------------------------------------------------------

  it("SSE connection count tracked correctly", async () => {
    const sessionId = "sse-count-1";
    createMockSession(sessionId, "SSE Count");

    const sse = server.getSSEManager();
    expect(sse.getConnectionCount()).toBe(0);

    const client1 = await connectSSE(sessionId);
    await delay(100);
    expect(sse.getConnectionCount()).toBeGreaterThanOrEqual(1);

    const client2 = await connectSSE(sessionId);
    await delay(100);
    expect(sse.getConnectionCount()).toBeGreaterThanOrEqual(2);

    client1.close();
    await delay(100);

    client2.close();
    await delay(100);
  });
});
