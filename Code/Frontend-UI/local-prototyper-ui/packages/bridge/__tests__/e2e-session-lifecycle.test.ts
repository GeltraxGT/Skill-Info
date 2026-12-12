// =============================================================================
// E2E Tests — Full Session Lifecycle through REST API
// =============================================================================

import { describe, it, expect, beforeAll, afterAll } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import * as os from "node:os";
import { BridgeServer } from "../src/server.js";

let server: BridgeServer;
let baseUrl: string;
let tmpDir: string;

beforeAll(async () => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bridge-e2e-lifecycle-"));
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

async function createSession(
  name?: string,
): Promise<{ id: string; body: Record<string, unknown> }> {
  const res = await post("/api/sessions", { name: name ?? "E2E Test" });
  const body = await res.json();
  return { id: body.session.id, body };
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("E2E: session lifecycle", () => {
  it("create session returns id, name, and revision 0", async () => {
    const res = await post("/api/sessions", {
      name: "Lifecycle Test",
      description: "Full lifecycle",
    });
    expect(res.status).toBe(201);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(body.session.id).toBeTruthy();
    expect(body.session.name).toBe("Lifecycle Test");
    expect(body.session.description).toBe("Full lifecycle");
    expect(body.session.revision).toBe(0);
    expect(body.session.createdAt).toBeTruthy();
    expect(body.session.updatedAt).toBeTruthy();
  });

  it("get session state returns spec, theme, and meta", async () => {
    const { id } = await createSession("State Check");
    const res = await get(`/api/sessions/${id}/state`);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);

    // Spec
    expect(body.spec).toBeDefined();
    expect(body.spec.root).toBeTruthy();
    expect(body.spec.elements).toBeDefined();

    // Theme
    expect(body.theme).toBeDefined();
    expect(typeof body.theme.hue).toBe("number");
    expect(typeof body.theme.chroma).toBe("number");
    expect(typeof body.theme.radius).toBe("number");

    // Meta
    expect(body.meta).toBeDefined();
    expect(body.meta.id).toBe(id);
    expect(body.meta.revision).toBe(0);
  });

  it("apply 5 add_element ops and revision increments correctly", async () => {
    const { id } = await createSession("Multi Ops");

    for (let i = 1; i <= 5; i++) {
      const res = await post(`/api/sessions/${id}/ops`, {
        ops: [
          {
            op: "add_element",
            key: `el-${i}`,
            element: { type: "Button", props: { label: `Button ${i}` } },
            parentKey: "container",
          },
        ],
      });
      const body = await res.json();
      expect(body.ok).toBe(true);
      expect(body.revision).toBe(i);
      expect(body.applied).toBe(1);
      expect(body.errors).toEqual([]);
    }

    // Verify final state
    const stateRes = await get(`/api/sessions/${id}/state`);
    const state = await stateRes.json();
    expect(state.meta.revision).toBe(5);
    for (let i = 1; i <= 5; i++) {
      expect(state.spec.elements[`el-${i}`]).toBeDefined();
      expect(state.spec.elements[`el-${i}`].type).toBe("Button");
    }
  });

  it("apply ops with idempotency key — second call returns cached result", async () => {
    const { id } = await createSession("Idempotent");
    const key = crypto.randomUUID();

    const res1 = await post(`/api/sessions/${id}/ops`, {
      ops: [
        {
          op: "add_element",
          key: "idem-btn",
          element: { type: "Button", props: { label: "Click" } },
          parentKey: "container",
        },
      ],
      idempotencyKey: key,
    });
    const body1 = await res1.json();
    expect(body1.revision).toBe(1);

    // Same key — different ops should return cached result
    const res2 = await post(`/api/sessions/${id}/ops`, {
      ops: [{ op: "set_root", root: "heading" }],
      idempotencyKey: key,
    });
    const body2 = await res2.json();
    expect(body2.revision).toBe(1); // Cached, not re-applied

    // Verify root was NOT changed (cached response returned, op not applied)
    const stateRes = await get(`/api/sessions/${id}/state`);
    const state = await stateRes.json();
    expect(state.spec.root).toBe("container"); // Original root kept
  });

  it("get history returns audit entries matching ops applied", async () => {
    const { id } = await createSession("History Check");

    // Apply 3 ops in sequence
    await post(`/api/sessions/${id}/ops`, {
      ops: [{ op: "set_root", root: "container" }],
      agentId: "agent-1",
    });
    await post(`/api/sessions/${id}/ops`, {
      ops: [
        {
          op: "add_element",
          key: "new-btn",
          element: { type: "Button", props: {} },
          parentKey: "container",
        },
      ],
      agentId: "agent-1",
    });
    await post(`/api/sessions/${id}/ops`, {
      ops: [{ op: "set_prop", key: "new-btn", prop: "label", value: "Go" }],
      agentId: "agent-2",
    });

    const histRes = await get(`/api/sessions/${id}/history`);
    const hist = await histRes.json();
    expect(hist.ok).toBe(true);
    expect(hist.entries).toHaveLength(3);
    expect(hist.entries[0].revision).toBe(1);
    expect(hist.entries[1].revision).toBe(2);
    expect(hist.entries[2].revision).toBe(3);
    expect(hist.entries[0].agentId).toBe("agent-1");
    expect(hist.entries[2].agentId).toBe("agent-2");
  });

  it("set presence and get presence returns agent status", async () => {
    const { id } = await createSession("Presence Check");

    const res = await post(`/api/sessions/${id}/presence`, {
      agentId: "agent-x",
      name: "Test Agent",
      status: "editing",
    });
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(body.presence["agent-x"]).toBeDefined();
    expect(body.presence["agent-x"].name).toBe("Test Agent");
    expect(body.presence["agent-x"].status).toBe("editing");
    expect(typeof body.presence["agent-x"].updatedAt).toBe("number");
  });

  it("delete session — subsequent get returns 404", async () => {
    const { id } = await createSession("Delete Test");

    // Verify it exists
    const getRes = await get(`/api/sessions/${id}`);
    expect(getRes.status).toBe(200);

    // Delete
    const delRes = await del(`/api/sessions/${id}`);
    expect(delRes.status).toBe(200);
    const delBody = await delRes.json();
    expect(delBody.ok).toBe(true);

    // Verify 404 on all endpoints
    const afterGet = await get(`/api/sessions/${id}`);
    expect(afterGet.status).toBe(404);

    const afterState = await get(`/api/sessions/${id}/state`);
    expect(afterState.status).toBe(404);

    const afterHistory = await get(`/api/sessions/${id}/history`);
    expect(afterHistory.status).toBe(404);

    const afterOps = await post(`/api/sessions/${id}/ops`, {
      ops: [{ op: "set_root", root: "x" }],
    });
    expect(afterOps.status).toBe(404);
  });

  it("create multiple sessions — sessions are only readable by id", async () => {
    const ids: string[] = [];
    for (let i = 0; i < 3; i++) {
      const { id } = await createSession(`Multi ${i}`);
      ids.push(id);
    }

    const listRes = await get("/api/sessions");
    expect(listRes.status).toBe(200);
    const listBody = await listRes.json();
    expect(listBody.ok).toBe(true);
    expect(Array.isArray(listBody.sessions)).toBe(true);
    expect(listBody.sessions).toEqual([]);

    for (const id of ids) {
      const res = await get(`/api/sessions/${id}`);
      expect(res.status).toBe(200);
    }
  });

  it("apply 50 rapid ops — final state has all elements", async () => {
    const { id } = await createSession("Rapid Ops");

    // Fire 50 sequential ops quickly
    for (let i = 0; i < 50; i++) {
      const res = await post(`/api/sessions/${id}/ops`, {
        ops: [
          {
            op: "add_element",
            key: `rapid-${i}`,
            element: { type: "Box", props: { index: i } },
            parentKey: "container",
          },
        ],
      });
      const body = await res.json();
      expect(body.ok).toBe(true);
    }

    // Verify final state
    const stateRes = await get(`/api/sessions/${id}/state`);
    const state = await stateRes.json();
    expect(state.meta.revision).toBe(50);

    for (let i = 0; i < 50; i++) {
      expect(state.spec.elements[`rapid-${i}`]).toBeDefined();
      expect(state.spec.elements[`rapid-${i}`].props.index).toBe(i);
    }

    // Container should have all 50 + original children
    const containerChildren = state.spec.elements["container"].children;
    expect(containerChildren).toBeDefined();
    for (let i = 0; i < 50; i++) {
      expect(containerChildren).toContain(`rapid-${i}`);
    }
  });

  it("invalid ops (missing parent) return error receipts but server keeps running", async () => {
    const { id } = await createSession("Error Ops");

    const res = await post(`/api/sessions/${id}/ops`, {
      ops: [
        {
          op: "add_element",
          key: "orphan",
          element: { type: "Box", props: {} },
          parentKey: "nonexistent-parent",
        },
      ],
    });
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(body.applied).toBe(0);
    expect(body.errors.length).toBe(1);
    expect(body.errors[0]).toContain("nonexistent-parent");
    expect(body.receipts).toHaveLength(1);
    expect(body.receipts[0].ok).toBe(false);

    // Server still works — apply a valid op
    const validRes = await post(`/api/sessions/${id}/ops`, {
      ops: [
        {
          op: "add_element",
          key: "valid-btn",
          element: { type: "Button", props: {} },
          parentKey: "container",
        },
      ],
    });
    const validBody = await validRes.json();
    expect(validBody.ok).toBe(true);
    expect(validBody.applied).toBe(1);
  });

  it("batch of mixed valid and invalid ops — partial success", async () => {
    const { id } = await createSession("Mixed Ops");

    const res = await post(`/api/sessions/${id}/ops`, {
      ops: [
        // Valid — set a prop on existing element
        { op: "set_prop", key: "container", prop: "title", value: "Hello" },
        // Invalid — element doesn't exist
        { op: "set_prop", key: "ghost", prop: "x", value: 1 },
        // Valid — add element
        {
          op: "add_element",
          key: "ok-el",
          element: { type: "Text", props: { children: "Works" } },
          parentKey: "container",
        },
      ],
    });
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(body.applied).toBe(2);
    expect(body.errors).toHaveLength(1);
    expect(body.receipts).toHaveLength(3);
    expect(body.receipts[0].ok).toBe(true);
    expect(body.receipts[1].ok).toBe(false);
    expect(body.receipts[2].ok).toBe(true);
  });

  it("history supports from and limit pagination", async () => {
    const { id } = await createSession("History Pagination");

    // Create 10 entries
    for (let i = 0; i < 10; i++) {
      await post(`/api/sessions/${id}/ops`, {
        ops: [{ op: "set_root", root: "container" }],
      });
    }

    // Get entries 3-5 (0-indexed from=3, limit=3)
    const res = await get(`/api/sessions/${id}/history?from=3&limit=3`);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(body.entries).toHaveLength(3);
    expect(body.entries[0].revision).toBe(4); // 0-indexed from=3 → 4th entry
    expect(body.entries[2].revision).toBe(6);
  });
});
