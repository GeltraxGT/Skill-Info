// =============================================================================
// E2E Tests — RPC Tunnel: REST API → WebSocket Client → Response
// =============================================================================

import { describe, it, expect, beforeAll, afterAll } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import * as os from "node:os";
import { BridgeServer } from "../src/server.js";
import { HocuspocusProvider } from "@hocuspocus/provider";
import * as Y from "yjs";
import WebSocket from "ws";

let server: BridgeServer;
let baseUrl: string;
let port: number;
let tmpDir: string;

beforeAll(async () => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bridge-e2e-rpc-"));
  server = new BridgeServer({ port: 0, persistDir: tmpDir });
  port = await server.start();
  baseUrl = `http://localhost:${port}`;
});

afterAll(() => {
  server.stop();
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

async function post(urlPath: string, body?: unknown): Promise<Response> {
  return fetch(`${baseUrl}${urlPath}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
}

async function createSession(name?: string): Promise<string> {
  const res = await post("/api/sessions", { name: name ?? "RPC Test" });
  const body = await res.json();
  return body.session.id;
}

function connectWithRPCHandler(
  sessionId: string,
  handler?: (
    method: string,
    params: unknown,
  ) => { ok: boolean; result?: unknown; error?: string },
): { provider: HocuspocusProvider; doc: Y.Doc; synced: Promise<void> } {
  const doc = new Y.Doc();
  const provider = new HocuspocusProvider({
    url: `ws://localhost:${port}/ws`,
    name: sessionId,
    document: doc,
    WebSocketPolyfill: WebSocket as unknown as typeof globalThis.WebSocket,
    quiet: true,
  });

  // Handle RPC requests via stateless messages
  provider.on("stateless", ({ payload }: { payload: string }) => {
    const msg = JSON.parse(payload);
    if (msg.type === "rpc.request") {
      const defaultHandler = () => ({ ok: true, result: { echo: true } });
      const rpcHandler = handler ?? defaultHandler;
      const response = rpcHandler(msg.method, msg.params);

      provider.sendStateless(
        JSON.stringify({
          type: "rpc.response",
          requestId: msg.requestId,
          ...response,
        }),
      );
    }
  });

  const synced = new Promise<void>((resolve, reject) => {
    const timeout = setTimeout(
      () => reject(new Error("Sync timed out")),
      10_000,
    );
    if (provider.isSynced) {
      clearTimeout(timeout);
      resolve();
      return;
    }
    provider.on("synced", () => {
      clearTimeout(timeout);
      resolve();
    });
  });

  return { provider, doc, synced };
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("E2E: RPC tunnel", () => {
  it("send RPC request via REST — client receives and responds", async () => {
    const sessionId = await createSession("RPC Basic");
    const { provider, synced } = connectWithRPCHandler(
      sessionId,
      (method, params) => {
        return { ok: true, result: { method, params, validated: true } };
      },
    );
    await synced;

    // Small delay for connection registration
    await new Promise((r) => setTimeout(r, 100));

    const res = await post(`/api/sessions/${sessionId}/rpc`, {
      method: "validate",
      params: { selector: "#box" },
    });
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(body.result.method).toBe("validate");
    expect(body.result.params).toEqual({ selector: "#box" });
    expect(body.result.validated).toBe(true);

    provider.destroy();
  });

  it("RPC timeout returns error with code RPC_TIMEOUT", async () => {
    const sessionId = await createSession("RPC Timeout");
    // Connect a client that does NOT respond to RPCs
    const doc = new Y.Doc();
    const provider = new HocuspocusProvider({
      url: `ws://localhost:${port}/ws`,
      name: sessionId,
      document: doc,
      WebSocketPolyfill: WebSocket as unknown as typeof globalThis.WebSocket,
      quiet: true,
    });

    await new Promise<void>((resolve, reject) => {
      const t = setTimeout(() => reject(new Error("timeout")), 10_000);
      if (provider.isSynced) {
        clearTimeout(t);
        resolve();
        return;
      }
      provider.on("synced", () => {
        clearTimeout(t);
        resolve();
      });
    });

    await new Promise((r) => setTimeout(r, 100));

    const res = await post(`/api/sessions/${sessionId}/rpc`, {
      method: "slowMethod",
      timeoutMs: 200,
    });
    const body = await res.json();
    expect(body.ok).toBe(false);
    expect(body.code).toBe("RPC_TIMEOUT");

    provider.destroy();
  });

  it("no connected client returns error with code NO_VIEWERS", async () => {
    const sessionId = await createSession("RPC No Viewers");
    // No client connected

    const res = await post(`/api/sessions/${sessionId}/rpc`, {
      method: "ping",
    });
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(false);
    expect(body.code).toBe("NO_VIEWERS");
  });

  it("multiple concurrent RPCs — each resolved independently", async () => {
    const sessionId = await createSession("RPC Concurrent");
    const { provider, synced } = connectWithRPCHandler(
      sessionId,
      (method, params) => {
        return { ok: true, result: { method } };
      },
    );
    await synced;
    await new Promise((r) => setTimeout(r, 100));

    // Fire 3 RPCs concurrently
    const [r1, r2, r3] = await Promise.all([
      post(`/api/sessions/${sessionId}/rpc`, { method: "method1" }).then((r) =>
        r.json(),
      ),
      post(`/api/sessions/${sessionId}/rpc`, { method: "method2" }).then((r) =>
        r.json(),
      ),
      post(`/api/sessions/${sessionId}/rpc`, { method: "method3" }).then((r) =>
        r.json(),
      ),
    ]);

    expect(r1.ok).toBe(true);
    expect(r1.result.method).toBe("method1");
    expect(r2.ok).toBe(true);
    expect(r2.result.method).toBe("method2");
    expect(r3.ok).toBe(true);
    expect(r3.result.method).toBe("method3");

    provider.destroy();
  });

  it("RPC with invalid session returns SESSION_NOT_FOUND", async () => {
    const res = await post("/api/sessions/nonexistent-uuid/rpc", {
      method: "ping",
    });
    expect(res.status).toBe(404);
    const body = await res.json();
    expect(body.ok).toBe(false);
    expect(body.code).toBe("SESSION_NOT_FOUND");
  });

  it("client can return error via RPC", async () => {
    const sessionId = await createSession("RPC Client Error");
    const { provider, synced } = connectWithRPCHandler(sessionId, (method) => {
      return { ok: false, error: `Method ${method} not supported` };
    });
    await synced;
    await new Promise((r) => setTimeout(r, 100));

    const res = await post(`/api/sessions/${sessionId}/rpc`, {
      method: "unsupported",
    });
    const body = await res.json();
    expect(body.ok).toBe(false);
    expect(body.code).toBe("RPC_ERROR");
    expect(body.error).toContain("unsupported");

    provider.destroy();
  });
});
