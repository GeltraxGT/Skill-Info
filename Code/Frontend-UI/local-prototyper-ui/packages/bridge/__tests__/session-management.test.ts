import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { HocuspocusProvider } from "@hocuspocus/provider";
import WebSocket from "ws";
import * as Y from "yjs";
import { BridgeServer } from "../src/server.js";
import { getSessionIndex } from "../src/api/sessions.js";

describe("bridge session management", () => {
  let server: BridgeServer;
  let baseUrl: string;
  let port: number;
  let tmpDir: string;

  beforeEach(async () => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bridge-session-mgmt-"));
    server = new BridgeServer({
      port: 0,
      persistDir: tmpDir,
      sessionTtlMs: 1_000,
    });
    port = await server.start();
    baseUrl = `http://localhost:${port}`;
  });

  afterEach(() => {
    server.stop();
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  async function post(urlPath: string, body?: unknown): Promise<Response> {
    return fetch(`${baseUrl}${urlPath}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  async function get(urlPath: string): Promise<Response> {
    return fetch(`${baseUrl}${urlPath}`);
  }

  async function del(urlPath: string): Promise<Response> {
    return fetch(`${baseUrl}${urlPath}`, { method: "DELETE" });
  }

  async function createSession(name = "Session"): Promise<string> {
    const res = await post("/api/sessions", { name });
    const body = await res.json();
    return body.session.id;
  }

  function connectProvider(sessionId: string): {
    provider: HocuspocusProvider;
    doc: Y.Doc;
  } {
    const doc = new Y.Doc();
    const provider = new HocuspocusProvider({
      url: `ws://localhost:${port}/ws`,
      name: sessionId,
      document: doc,
      WebSocketPolyfill: WebSocket as unknown as typeof globalThis.WebSocket,
      quiet: true,
    });
    return { provider, doc };
  }

  async function waitFor(
    predicate: () => boolean,
    timeoutMs = 10_000,
    pollMs = 50,
  ): Promise<void> {
    const start = Date.now();
    while (!predicate()) {
      if (Date.now() - start > timeoutMs) {
        throw new Error("Timed out waiting for condition");
      }
      await new Promise((resolve) => setTimeout(resolve, pollMs));
    }
  }

  async function waitForSync(provider: HocuspocusProvider): Promise<void> {
    if (provider.isSynced) return;

    await new Promise<void>((resolve, reject) => {
      const timeout = setTimeout(() => {
        reject(new Error("Sync timed out"));
      }, 10_000);

      provider.on("synced", () => {
        clearTimeout(timeout);
        resolve();
      });
    });
  }

  it("does not discover session ids or open per-session direct connections", async () => {
    const id = await createSession("Unique");

    await get(`/api/sessions/${id}/state`);

    const directConnectionSpy = vi.spyOn(
      server.getHocuspocus(),
      "openDirectConnection",
    );

    const res = await get("/api/sessions");
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.sessions).toEqual([]);
    expect(directConnectionSpy).not.toHaveBeenCalled();
  });

  it("deletes a connected session without recreating persisted files", async () => {
    const id = await createSession("Delete Connected");

    await post(`/api/sessions/${id}/ops`, {
      ops: [{ op: "set_prop", key: "container", prop: "title", value: "Hi" }],
    });

    const { provider, doc } = connectProvider(id);
    await waitForSync(provider);

    doc.getMap("theme").set("hue", 123);
    await new Promise((resolve) => setTimeout(resolve, 100));

    const res = await del(`/api/sessions/${id}`);
    expect(res.status).toBe(200);

    await waitFor(() => server.getHocuspocus().documents.get(id) === undefined);
    await new Promise((resolve) => setTimeout(resolve, 2_500));

    expect(fs.existsSync(path.join(tmpDir, `${id}.ydoc`))).toBe(false);
    expect(fs.existsSync(path.join(tmpDir, `${id}.audit.jsonl`))).toBe(false);

    const afterDelete = await get(`/api/sessions/${id}`);
    expect(afterDelete.status).toBe(404);

    provider.destroy();
  });

  it("expires stale disconnected sessions during TTL sweep", async () => {
    const id = await createSession("TTL Expire");

    await post(`/api/sessions/${id}/ops`, {
      ops: [{ op: "set_root", root: "container" }],
    });

    const entry = getSessionIndex().get(id);
    expect(entry).toBeDefined();

    const now = Date.now();
    entry!.lastActivityAt = now - 10_000;
    entry!.meta.updatedAt = new Date(now - 10_000).toISOString();

    const result = await server.runSessionSweep(now);

    expect(result.deletedIds).toContain(id);
    expect(fs.existsSync(path.join(tmpDir, `${id}.ydoc`))).toBe(false);
    expect(fs.existsSync(path.join(tmpDir, `${id}.audit.jsonl`))).toBe(false);

    const afterSweep = await get(`/api/sessions/${id}`);
    expect(afterSweep.status).toBe(404);
  });

  it("does not expire sessions that still have active connections", async () => {
    const id = await createSession("TTL Active");
    const { provider } = connectProvider(id);
    await waitForSync(provider);

    const entry = getSessionIndex().get(id);
    expect(entry).toBeDefined();

    const now = Date.now();
    entry!.lastActivityAt = now - 10_000;
    entry!.meta.updatedAt = new Date(now - 10_000).toISOString();

    const result = await server.runSessionSweep(now);

    expect(result.deletedIds).not.toContain(id);
    expect(fs.existsSync(path.join(tmpDir, `${id}.ydoc`))).toBe(true);

    const afterSweep = await get(`/api/sessions/${id}`);
    expect(afterSweep.status).toBe(200);

    provider.destroy();
  });
});
