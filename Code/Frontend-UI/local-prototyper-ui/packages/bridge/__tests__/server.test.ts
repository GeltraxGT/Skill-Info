// =============================================================================
// Tests — BridgeServer (HTTP + WebSocket)
// =============================================================================

import { describe, it, expect, beforeAll, afterAll, beforeEach } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import * as os from "node:os";
import { BridgeServer } from "../src/server.js";
import { LIMITS } from "../src/limits.js";
import type { Spec, ThemeParams } from "../src/types.js";

let server: BridgeServer;
let baseUrl: string;
let tmpDir: string;

beforeAll(async () => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bridge-server-"));
  server = new BridgeServer({ port: 0, persistDir: tmpDir });
  const port = await server.start();
  baseUrl = `http://localhost:${port}`;
});

afterAll(() => {
  server.stop();
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

async function post(path: string, body?: unknown): Promise<Response> {
  return fetch(`${baseUrl}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
}

async function get(path: string): Promise<Response> {
  return fetch(`${baseUrl}${path}`);
}

async function del(path: string): Promise<Response> {
  return fetch(`${baseUrl}${path}`, { method: "DELETE" });
}

async function createTestSession(name?: string): Promise<string> {
  const res = await post("/api/sessions", { name: name ?? "Test Session" });
  const data = await res.json();
  return data.session.id;
}

// ---------------------------------------------------------------------------
// Health
// ---------------------------------------------------------------------------

describe("server: health", () => {
  it("GET /health responds with ok", async () => {
    const res = await get("/health");
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body).toEqual({ ok: true });
  });
});

// ---------------------------------------------------------------------------
// Session CRUD
// ---------------------------------------------------------------------------

describe("server: session CRUD", () => {
  it("POST /api/sessions creates a session", async () => {
    const res = await post("/api/sessions", {
      name: "My Design",
      description: "A test design",
    });
    expect(res.status).toBe(201);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(body.session.name).toBe("My Design");
    expect(body.session.id).toBeTruthy();
  });

  it("GET /api/sessions does not disclose active sessions", async () => {
    await createTestSession("Listed");
    const res = await get("/api/sessions");
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(body.sessions).toEqual([]);
  });

  it("GET /api/sessions/:id returns metadata", async () => {
    const createRes = await post("/api/sessions", {
      name: "Metadata Test",
      description: "A detailed metadata test",
    });
    expect(createRes.status).toBe(201);
    const created = await createRes.json();
    const id = created.session.id;

    const metaRes = await get(`/api/sessions/${id}`);
    expect(metaRes.status).toBe(200);
    const body = await metaRes.json();
    expect(body.ok).toBe(true);
    expect(body.session.id).toBe(id);
    expect(body.session.name).toBe("Metadata Test");
    expect(body.session.description).toBe("A detailed metadata test");
    expect(body.session.createdAt).toBeTruthy();
    expect(body.session.updatedAt).toBeTruthy();
  });

  it("GET /api/sessions/:id/state returns spec + theme", async () => {
    const id = await createTestSession("State Test");
    const res = await get(`/api/sessions/${id}/state`);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(body.spec).toBeDefined();
    expect(body.spec.root).toBeTruthy();
    expect(body.theme).toBeDefined();
    expect(typeof body.theme.hue).toBe("number");
    expect(body.meta).toBeDefined();
  });

  it("DELETE /api/sessions/:id closes session", async () => {
    const id = await createTestSession("Delete Me");
    const res = await del(`/api/sessions/${id}`);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);

    // Verify gone
    const res2 = await get(`/api/sessions/${id}`);
    expect(res2.status).toBe(404);
  });
});

// ---------------------------------------------------------------------------
// 404
// ---------------------------------------------------------------------------

describe("server: 404", () => {
  it("returns 404 for unknown session", async () => {
    const res = await get("/api/sessions/nonexistent-id");
    expect(res.status).toBe(404);
  });

  it("returns 404 for unknown route", async () => {
    const res = await get("/api/unknown");
    expect(res.status).toBe(404);
  });
});

// ---------------------------------------------------------------------------
// Request limits
// ---------------------------------------------------------------------------

describe("server: request limits", () => {
  it("rejects JSON request bodies above the configured byte limit", async () => {
    const res = await fetch(`${baseUrl}/api/sessions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Too Large",
        description: "x".repeat(LIMITS.maxJsonBodyBytes),
      }),
    });

    expect(res.status).toBe(413);
    const body = await res.json();
    expect(body.code).toBe("BODY_TOO_LARGE");
  });

  it("rejects operation batches above the configured count limit", async () => {
    const id = await createTestSession("Too Many Ops");
    const res = await post(`/api/sessions/${id}/ops`, {
      ops: Array.from({ length: LIMITS.maxOpsPerRequest + 1 }, (_, index) => ({
        op: "set_prop",
        key: "container",
        prop: `data-${index}`,
        value: index,
      })),
    });

    expect(res.status).toBe(413);
    const body = await res.json();
    expect(body.code).toBe("TOO_MANY_OPS");
  });

  it("rejects oversized specs during session creation", async () => {
    const res = await post("/api/sessions", {
      name: "Huge Spec",
      spec: {
        root: "root",
        elements: {
          root: {
            type: "Text",
            props: { children: "x".repeat(LIMITS.maxSpecBytes) },
          },
        },
      },
    });

    expect(res.status).toBe(413);
    const body = await res.json();
    expect(body.code).toBe("SPEC_TOO_LARGE");
  });
});

// ---------------------------------------------------------------------------
// Operations
// ---------------------------------------------------------------------------

describe("server: operations", () => {
  it("POST /api/sessions/:id/ops applies operations", async () => {
    const id = await createTestSession("Ops Test");
    const res = await post(`/api/sessions/${id}/ops`, {
      ops: [
        {
          op: "add_element",
          key: "btn",
          element: { type: "Button", props: { label: "Click me" } },
          parentKey: "container",
        },
      ],
    });
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(body.applied).toBe(1);
    expect(body.errors).toEqual([]);
    expect(body.revision).toBe(1);

    // Verify state
    const stateRes = await get(`/api/sessions/${id}/state`);
    const state = await stateRes.json();
    expect(state.spec.elements["btn"]).toBeDefined();
    expect(state.spec.elements["btn"].type).toBe("Button");
  });

  it("ops on unknown session returns 404", async () => {
    const res = await post("/api/sessions/nonexistent/ops", {
      ops: [{ op: "set_root", root: "x" }],
    });
    expect(res.status).toBe(404);
  });

  it("invalid ops return errors, not crash", async () => {
    const id = await createTestSession("Error Ops Test");
    const res = await post(`/api/sessions/${id}/ops`, {
      ops: [{ op: "set_prop", key: "nonexistent", prop: "x", value: 1 }],
    });
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(body.errors.length).toBe(1);
    expect(body.applied).toBe(0);
  });
});

// ---------------------------------------------------------------------------
// Presence
// ---------------------------------------------------------------------------

describe("server: presence", () => {
  it("POST /api/sessions/:id/presence updates presence", async () => {
    const id = await createTestSession("Presence Test");
    const res = await post(`/api/sessions/${id}/presence`, {
      agentId: "agent-1",
      name: "Claude",
      status: "editing",
    });
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(body.presence["agent-1"]).toBeDefined();
    expect(body.presence["agent-1"].name).toBe("Claude");
  });
});

// ---------------------------------------------------------------------------
// WebSocket upgrade
// ---------------------------------------------------------------------------

describe("server: WebSocket", () => {
  it("WebSocket upgrade to /ws succeeds", async () => {
    const id = await createTestSession("WS Test");

    // Use the @hocuspocus/provider to connect
    const { HocuspocusProvider } = await import("@hocuspocus/provider");

    const port = (server as unknown as { port: number }).port;

    await new Promise<void>((resolve, reject) => {
      const timeout = setTimeout(() => {
        provider.destroy();
        reject(new Error("WebSocket connection timed out"));
      }, 5000);

      const provider = new HocuspocusProvider({
        url: `ws://localhost:${port}/ws`,
        name: id,
        onConnect() {
          clearTimeout(timeout);
          provider.destroy();
          resolve();
        },
        onClose({ event }) {
          // Only reject if we haven't resolved yet
          clearTimeout(timeout);
        },
      });
    });
  });
});

// ---------------------------------------------------------------------------
// Session with custom spec/theme
// ---------------------------------------------------------------------------

describe("server: custom initial data", () => {
  it("creates session with custom spec and theme", async () => {
    const customSpec: Spec = {
      root: "box",
      elements: {
        box: { type: "Box", props: { className: "custom" } },
      },
    };
    const customTheme: ThemeParams = {
      hue: 120,
      chroma: 0.15,
      grayChroma: 0.005,
      radius: 12,
    };

    const res = await post("/api/sessions", {
      name: "Custom",
      spec: customSpec,
      theme: customTheme,
    });
    expect(res.status).toBe(201);
    const { session } = await res.json();

    const stateRes = await get(`/api/sessions/${session.id}/state`);
    const state = await stateRes.json();
    expect(state.spec.root).toBe("box");
    expect(state.spec.elements["box"].props.className).toBe("custom");
    expect(state.theme.hue).toBe(120);
    expect(state.theme.radius).toBe(12);
  });
});

// ---------------------------------------------------------------------------
// RPC endpoint
// ---------------------------------------------------------------------------

describe("server: RPC endpoint", () => {
  it("POST /api/sessions/:id/rpc returns SESSION_NOT_FOUND for unknown session", async () => {
    const res = await post("/api/sessions/nonexistent/rpc", {
      method: "ping",
    });
    expect(res.status).toBe(404);
    const body = await res.json();
    expect(body.code).toBe("SESSION_NOT_FOUND");
  });

  it("POST /api/sessions/:id/rpc returns NO_VIEWERS when no clients connected", async () => {
    const id = await createTestSession("RPC Test");
    const res = await post(`/api/sessions/${id}/rpc`, {
      method: "ping",
    });
    // Returns 200 with error payload (the RPC error is in the body, not HTTP status)
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(false);
    expect(body.code).toBe("NO_VIEWERS");
  });
});

// ---------------------------------------------------------------------------
// History endpoint
// ---------------------------------------------------------------------------

describe("server: history endpoint", () => {
  it("GET /api/sessions/:id/history returns audit log", async () => {
    const id = await createTestSession("History Test");

    // Apply some ops to create audit entries
    await post(`/api/sessions/${id}/ops`, {
      ops: [{ op: "set_root", root: "container" }],
      agentId: "agent-1",
    });
    await post(`/api/sessions/${id}/ops`, {
      ops: [
        { op: "set_prop", key: "container", prop: "className", value: "p-8" },
      ],
      agentId: "agent-1",
    });

    const res = await get(`/api/sessions/${id}/history`);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(body.entries).toHaveLength(2);
    expect(body.entries[0].revision).toBe(1);
    expect(body.entries[1].revision).toBe(2);
  });

  it("GET /api/sessions/:id/history supports from and limit", async () => {
    const id = await createTestSession("History Paging");

    // Create 5 entries
    for (let i = 0; i < 5; i++) {
      await post(`/api/sessions/${id}/ops`, {
        ops: [{ op: "set_root", root: "container" }],
      });
    }

    const res = await get(`/api/sessions/${id}/history?from=1&limit=2`);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.entries).toHaveLength(2);
    expect(body.entries[0].revision).toBe(2); // 0-indexed from=1 → second entry
  });

  it("GET /api/sessions/:id/history returns 404 for unknown session", async () => {
    const res = await get("/api/sessions/nonexistent/history");
    expect(res.status).toBe(404);
  });

  it("DELETE also removes audit log", async () => {
    const id = await createTestSession("Delete Audit");

    // Create some history
    await post(`/api/sessions/${id}/ops`, {
      ops: [{ op: "set_root", root: "container" }],
    });

    // Verify history exists
    const histRes = await get(`/api/sessions/${id}/history`);
    const histBody = await histRes.json();
    expect(histBody.entries.length).toBeGreaterThan(0);

    // Delete session
    await del(`/api/sessions/${id}`);

    // Session gone
    const res = await get(`/api/sessions/${id}/history`);
    expect(res.status).toBe(404);
  });
});

// ---------------------------------------------------------------------------
// Operations — receipts in response
// ---------------------------------------------------------------------------

describe("server: ops receipts", () => {
  it("ops response includes receipts array", async () => {
    const id = await createTestSession("Receipt Test");
    const res = await post(`/api/sessions/${id}/ops`, {
      ops: [
        { op: "set_root", root: "container" },
        { op: "set_prop", key: "container", prop: "className", value: "p-8" },
      ],
    });
    const body = await res.json();
    expect(body.receipts).toBeDefined();
    expect(body.receipts).toHaveLength(2);
    expect(body.receipts[0].ok).toBe(true);
    expect(body.receipts[1].ok).toBe(true);
  });

  it("ops response includes failed receipts", async () => {
    const id = await createTestSession("Failed Receipt");
    const res = await post(`/api/sessions/${id}/ops`, {
      ops: [
        { op: "set_prop", key: "nonexistent", prop: "x", value: 1 },
        { op: "set_root", root: "container" },
      ],
    });
    const body = await res.json();
    expect(body.receipts).toHaveLength(2);
    expect(body.receipts[0].ok).toBe(false);
    expect(body.receipts[0].error).toBeDefined();
    expect(body.receipts[1].ok).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// getRPCBridge accessor
// ---------------------------------------------------------------------------

describe("server: getRPCBridge", () => {
  it("returns RPCBridge instance", () => {
    const rpc = server.getRPCBridge();
    expect(rpc).toBeDefined();
    expect(typeof rpc.call).toBe("function");
    expect(typeof rpc.handleResponse).toBe("function");
    expect(typeof rpc.cleanup).toBe("function");
  });
});
