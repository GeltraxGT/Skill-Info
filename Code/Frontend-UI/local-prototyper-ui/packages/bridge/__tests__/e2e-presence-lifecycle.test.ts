// =============================================================================
// E2E Tests — Presence Lifecycle (via REST API with real/fake timers)
// =============================================================================

import {
  describe,
  it,
  expect,
  beforeAll,
  afterAll,
  vi,
  afterEach,
} from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import * as os from "node:os";
import { BridgeServer } from "../src/server.js";
import {
  getPresenceStore,
  runCleanupPass,
  stopCleanupLoop,
} from "../src/api/presence.js";
import { HocuspocusProvider } from "@hocuspocus/provider";
import * as Y from "yjs";
import WebSocket from "ws";

let server: BridgeServer;
let baseUrl: string;
let port: number;
let tmpDir: string;

beforeAll(async () => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bridge-e2e-presence-"));
  server = new BridgeServer({ port: 0, persistDir: tmpDir });
  port = await server.start();
  baseUrl = `http://localhost:${port}`;
});

afterAll(() => {
  server.stop();
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

afterEach(() => {
  stopCleanupLoop();
  vi.useRealTimers();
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
  const res = await post("/api/sessions", { name: name ?? "Presence Test" });
  const body = await res.json();
  return body.session.id;
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("E2E: presence lifecycle", () => {
  it("set presence — presence returned in response", async () => {
    const id = await createSession("Presence Set");

    const res = await post(`/api/sessions/${id}/presence`, {
      agentId: "agent-a",
      name: "Claude",
      status: "editing",
    });
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(body.presence["agent-a"]).toBeDefined();
    expect(body.presence["agent-a"].name).toBe("Claude");
    expect(body.presence["agent-a"].status).toBe("editing");
  });

  it("update presence — updatedAt refreshed", async () => {
    const id = await createSession("Presence Update");

    const res1 = await post(`/api/sessions/${id}/presence`, {
      agentId: "agent-u",
      status: "viewing",
    });
    const body1 = await res1.json();
    const firstUpdate = body1.presence["agent-u"].updatedAt;

    // Small delay to ensure time moves forward
    await new Promise((r) => setTimeout(r, 20));

    const res2 = await post(`/api/sessions/${id}/presence`, {
      agentId: "agent-u",
      status: "editing",
    });
    const body2 = await res2.json();
    const secondUpdate = body2.presence["agent-u"].updatedAt;

    expect(secondUpdate).toBeGreaterThanOrEqual(firstUpdate);
    expect(body2.presence["agent-u"].status).toBe("editing");
  });

  it("advance 31s — presence status changes to idle", async () => {
    const id = await createSession("Presence Idle");

    // Set presence with real time
    await post(`/api/sessions/${id}/presence`, {
      agentId: "agent-idle",
      status: "editing",
    });

    // Switch to fake timers and advance 31s
    vi.useFakeTimers();
    const now = Date.now();
    vi.setSystemTime(now + 31_000);

    const modified = runCleanupPass();
    expect(modified).toBeGreaterThanOrEqual(1);

    // Check the store directly
    const store = getPresenceStore().get(id);
    expect(store).toBeDefined();
    expect(store!.get("agent-idle")!.status).toBe("idle");
  });

  it("advance 121s — presence entry removed", async () => {
    const id = await createSession("Presence Remove");

    await post(`/api/sessions/${id}/presence`, {
      agentId: "agent-gone",
      status: "editing",
    });

    vi.useFakeTimers();
    const now = Date.now();
    vi.setSystemTime(now + 121_000);

    runCleanupPass();

    // Entry should be removed
    const store = getPresenceStore().get(id);
    // Either the map is gone or the agent entry is gone
    expect(!store || !store.has("agent-gone")).toBe(true);
  });

  it("multiple agents — each tracked independently", async () => {
    const id = await createSession("Multi Agent");

    await post(`/api/sessions/${id}/presence`, {
      agentId: "agent-1",
      name: "Agent One",
      status: "editing",
    });
    const res = await post(`/api/sessions/${id}/presence`, {
      agentId: "agent-2",
      name: "Agent Two",
      status: "viewing",
    });
    const body = await res.json();

    expect(body.presence["agent-1"]).toBeDefined();
    expect(body.presence["agent-2"]).toBeDefined();
    expect(body.presence["agent-1"].name).toBe("Agent One");
    expect(body.presence["agent-2"].name).toBe("Agent Two");
    expect(body.presence["agent-1"].status).toBe("editing");
    expect(body.presence["agent-2"].status).toBe("viewing");
  });

  it("presence broadcast received by WebSocket client", async () => {
    const id = await createSession("Presence Broadcast");
    const doc = new Y.Doc();
    const provider = new HocuspocusProvider({
      url: `ws://localhost:${port}/ws`,
      name: id,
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

    // Listen for presence broadcast
    const received: unknown[] = [];
    provider.on("stateless", ({ payload }: { payload: string }) => {
      const msg = JSON.parse(payload);
      if (msg.type === "presence.update") {
        received.push(msg);
      }
    });

    // Set presence via REST — this should trigger a broadcast
    await post(`/api/sessions/${id}/presence`, {
      agentId: "broadcast-agent",
      name: "Broadcaster",
      status: "editing",
    });

    // Wait for message to arrive
    await new Promise((r) => setTimeout(r, 300));

    expect(received.length).toBeGreaterThan(0);
    const msg = received[0] as {
      type: string;
      sessionId: string;
      presence: Record<string, { name: string }>;
    };
    expect(msg.type).toBe("presence.update");
    expect(msg.sessionId).toBe(id);
    expect(msg.presence["broadcast-agent"]).toBeDefined();
    expect(msg.presence["broadcast-agent"].name).toBe("Broadcaster");

    provider.destroy();
  });
});
