// =============================================================================
// Tests — Idempotency Keys
// =============================================================================

import {
  describe,
  it,
  expect,
  beforeAll,
  afterAll,
  vi,
  beforeEach,
} from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import * as os from "node:os";
import { BridgeServer } from "../src/server.js";
import {
  clearIdempotencyCache,
  getIdempotencyCacheSize,
} from "../src/api/ops.js";

let server: BridgeServer;
let baseUrl: string;
let tmpDir: string;

beforeAll(async () => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bridge-idempotency-"));
  server = new BridgeServer({ port: 0, persistDir: tmpDir });
  const port = await server.start();
  baseUrl = `http://localhost:${port}`;
});

afterAll(() => {
  server.stop();
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

beforeEach(() => {
  clearIdempotencyCache();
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

async function createTestSession(name?: string): Promise<string> {
  const res = await post("/api/sessions", { name: name ?? "Test" });
  const data = await res.json();
  return data.session.id;
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("idempotency keys", () => {
  it("same key returns cached result", async () => {
    const id = await createTestSession("Idemp Test");
    const key = crypto.randomUUID();

    const res1 = await post(`/api/sessions/${id}/ops`, {
      ops: [{ op: "set_root", root: "container" }],
      idempotencyKey: key,
    });
    const body1 = await res1.json();
    expect(body1.ok).toBe(true);
    const rev1 = body1.revision;

    // Same key — should return cached result with same revision
    const res2 = await post(`/api/sessions/${id}/ops`, {
      ops: [{ op: "set_root", root: "heading" }],
      idempotencyKey: key,
    });
    const body2 = await res2.json();
    expect(body2.ok).toBe(true);
    expect(body2.revision).toBe(rev1); // Same — cached
  });

  it("different key applies fresh", async () => {
    const id = await createTestSession("Idemp Test 2");

    const res1 = await post(`/api/sessions/${id}/ops`, {
      ops: [{ op: "set_root", root: "container" }],
      idempotencyKey: "key-1",
    });
    const body1 = await res1.json();

    const res2 = await post(`/api/sessions/${id}/ops`, {
      ops: [{ op: "set_root", root: "container" }],
      idempotencyKey: "key-2",
    });
    const body2 = await res2.json();

    expect(body2.revision).toBe(body1.revision + 1); // Fresh apply
  });

  it("no idempotency key always applies fresh", async () => {
    const id = await createTestSession("No Idemp");

    const res1 = await post(`/api/sessions/${id}/ops`, {
      ops: [{ op: "set_root", root: "container" }],
    });
    const body1 = await res1.json();

    const res2 = await post(`/api/sessions/${id}/ops`, {
      ops: [{ op: "set_root", root: "container" }],
    });
    const body2 = await res2.json();

    expect(body2.revision).toBe(body1.revision + 1);
  });

  it("expired key re-applies", async () => {
    const id = await createTestSession("Expired");
    const key = crypto.randomUUID();

    const res1 = await post(`/api/sessions/${id}/ops`, {
      ops: [{ op: "set_root", root: "container" }],
      idempotencyKey: key,
    });
    const body1 = await res1.json();

    // Manually expire the cache entry by clearing it
    clearIdempotencyCache();

    const res2 = await post(`/api/sessions/${id}/ops`, {
      ops: [{ op: "set_root", root: "container" }],
      idempotencyKey: key,
    });
    const body2 = await res2.json();

    expect(body2.revision).toBe(body1.revision + 1); // Fresh apply
  });

  it("cache tracks entries", async () => {
    const id = await createTestSession("Cache Size");

    expect(getIdempotencyCacheSize()).toBe(0);

    await post(`/api/sessions/${id}/ops`, {
      ops: [{ op: "set_root", root: "container" }],
      idempotencyKey: "key-a",
    });
    expect(getIdempotencyCacheSize()).toBe(1);

    await post(`/api/sessions/${id}/ops`, {
      ops: [{ op: "set_root", root: "container" }],
      idempotencyKey: "key-b",
    });
    expect(getIdempotencyCacheSize()).toBe(2);

    // Using existing key doesn't add new entry
    await post(`/api/sessions/${id}/ops`, {
      ops: [{ op: "set_root", root: "container" }],
      idempotencyKey: "key-a",
    });
    expect(getIdempotencyCacheSize()).toBe(2);
  });
});
