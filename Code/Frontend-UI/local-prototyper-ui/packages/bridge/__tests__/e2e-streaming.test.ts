// =============================================================================
// E2E Tests — Streaming: Rapid Sequential Ops with Connected Yjs Client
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
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bridge-e2e-stream-"));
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

async function get(urlPath: string): Promise<Response> {
  return fetch(`${baseUrl}${urlPath}`);
}

async function createSession(name?: string, spec?: unknown): Promise<string> {
  const res = await post("/api/sessions", {
    name: name ?? "Stream Test",
    ...(spec ? { spec } : {}),
  });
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

function waitForSync(provider: HocuspocusProvider): Promise<void> {
  return new Promise<void>((resolve, reject) => {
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
}

function readElementsFromDoc(
  doc: Y.Doc,
): Record<string, { type: string; props: Record<string, unknown> }> {
  const ySpec = doc.getMap("spec");
  const yElements = ySpec.get("elements") as Y.Map<Y.Map<unknown>> | undefined;
  const result: Record<
    string,
    { type: string; props: Record<string, unknown> }
  > = {};
  if (yElements) {
    yElements.forEach((yEl, key) => {
      const type = yEl.get("type") as string;
      const yProps = yEl.get("props") as Y.Map<unknown> | undefined;
      const props: Record<string, unknown> = {};
      if (yProps)
        yProps.forEach((v, k) => {
          props[k] = v;
        });
      result[key] = { type, props };
    });
  }
  return result;
}

function delay(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("E2E: streaming ops with connected client", () => {
  it("apply 20 ops one at a time — client Y.Doc has all 20 elements", async () => {
    // Create session with a minimal root
    const sessionId = await createSession("Stream 20", {
      root: "root",
      elements: {
        root: { type: "Box", props: { className: "flex flex-col" } },
      },
    });

    // Connect Yjs client
    const { provider, doc } = connectProvider(sessionId);
    await waitForSync(provider);

    // Apply 20 ops one at a time with small delay
    const receipts: Array<{ ok: boolean; revision: number }> = [];
    for (let i = 0; i < 20; i++) {
      const res = await post(`/api/sessions/${sessionId}/ops`, {
        ops: [
          {
            op: "add_element",
            key: `stream-${i}`,
            element: {
              type: "Text",
              props: { children: `Item ${i}`, index: i },
            },
            parentKey: "root",
          },
        ],
      });
      const body = await res.json();
      receipts.push({ ok: body.ok, revision: body.revision });
      await delay(10);
    }

    // Wait for Yjs sync to settle
    await delay(500);

    // Verify all per-op receipts are ok
    for (let i = 0; i < 20; i++) {
      expect(receipts[i].ok).toBe(true);
    }

    // Verify revision is 20
    const stateRes = await get(`/api/sessions/${sessionId}/state`);
    const state = await stateRes.json();
    expect(state.meta.revision).toBe(20);

    // Verify client's Y.Doc has all 20 elements
    const elements = readElementsFromDoc(doc);
    for (let i = 0; i < 20; i++) {
      expect(elements[`stream-${i}`]).toBeDefined();
      expect(elements[`stream-${i}`].type).toBe("Text");
      expect(elements[`stream-${i}`].props.index).toBe(i);
    }

    // Verify history has 20 entries
    const histRes = await get(`/api/sessions/${sessionId}/history`);
    const hist = await histRes.json();
    expect(hist.entries).toHaveLength(20);
    for (let i = 0; i < 20; i++) {
      expect(hist.entries[i].revision).toBe(i + 1);
    }

    provider.destroy();
  });

  it("rapid update_props ops — all property changes reflected in client", async () => {
    const sessionId = await createSession("Stream Props", {
      root: "card",
      elements: {
        card: {
          type: "Card",
          props: { className: "p-4" },
          children: ["target"],
        },
        target: { type: "Box", props: { step: 0 } },
      },
    });

    const { provider, doc } = connectProvider(sessionId);
    await waitForSync(provider);

    // Apply 15 rapid prop updates
    for (let i = 1; i <= 15; i++) {
      await post(`/api/sessions/${sessionId}/ops`, {
        ops: [
          {
            op: "update_props",
            key: "target",
            props: { step: i, label: `Step ${i}` },
          },
        ],
      });
      await delay(10);
    }

    await delay(500);

    // Client should reflect the final prop value
    const ySpec = doc.getMap("spec");
    const yElements = ySpec.get("elements") as Y.Map<Y.Map<unknown>>;
    const yTarget = yElements.get("target")!;
    const yProps = yTarget.get("props") as Y.Map<unknown>;
    expect(yProps.get("step")).toBe(15);
    expect(yProps.get("label")).toBe("Step 15");

    provider.destroy();
  });

  it("mixed add + update ops streamed — final state is coherent", async () => {
    const sessionId = await createSession("Stream Mixed", {
      root: "container",
      elements: {
        container: { type: "Box", props: {} },
      },
    });

    const { provider, doc } = connectProvider(sessionId);
    await waitForSync(provider);

    // Add 5 elements, then update each one
    for (let i = 0; i < 5; i++) {
      await post(`/api/sessions/${sessionId}/ops`, {
        ops: [
          {
            op: "add_element",
            key: `item-${i}`,
            element: { type: "Button", props: { label: `v0` } },
            parentKey: "container",
          },
        ],
      });
      await delay(5);
    }

    for (let i = 0; i < 5; i++) {
      await post(`/api/sessions/${sessionId}/ops`, {
        ops: [
          { op: "set_prop", key: `item-${i}`, prop: "label", value: `v1-${i}` },
        ],
      });
      await delay(5);
    }

    await delay(500);

    // Verify all elements have updated props
    const elements = readElementsFromDoc(doc);
    for (let i = 0; i < 5; i++) {
      expect(elements[`item-${i}`]).toBeDefined();
      expect(elements[`item-${i}`].props.label).toBe(`v1-${i}`);
    }

    // Revision should be 10 (5 adds + 5 updates)
    const stateRes = await get(`/api/sessions/${sessionId}/state`);
    const state = await stateRes.json();
    expect(state.meta.revision).toBe(10);

    provider.destroy();
  });

  it("theme CSS streaming — final CSS is applied", async () => {
    const sessionId = await createSession("Stream CSS");
    const { provider, doc } = connectProvider(sessionId);
    await waitForSync(provider);

    // Stream 5 CSS updates
    const cssValues = [
      ":root { --hue: 10; }",
      ":root { --hue: 20; }",
      ":root { --hue: 30; }",
      ":root { --hue: 40; }",
      ":root { --hue: 50; }",
    ];

    for (const css of cssValues) {
      await post(`/api/sessions/${sessionId}/ops`, {
        ops: [{ op: "set_theme_css", css }],
      });
      await delay(10);
    }

    await delay(500);

    const yCSS = doc.getText("themeCSS");
    expect(yCSS.toString()).toBe(":root { --hue: 50; }");

    provider.destroy();
  });

  it("replace_spec while client connected — client sees new spec", async () => {
    const sessionId = await createSession("Stream Replace");
    const { provider, doc } = connectProvider(sessionId);
    await waitForSync(provider);

    // Replace entire spec
    const newSpec = {
      root: "page",
      elements: {
        page: {
          type: "Page",
          props: { title: "Replaced" },
          children: ["hero"],
        },
        hero: { type: "Hero", props: { heading: "Welcome" } },
      },
    };

    await post(`/api/sessions/${sessionId}/ops`, {
      ops: [{ op: "replace_spec", spec: newSpec }],
    });

    await delay(300);

    const ySpec = doc.getMap("spec");
    expect(ySpec.get("root")).toBe("page");

    const yElements = ySpec.get("elements") as Y.Map<Y.Map<unknown>>;
    expect(yElements.has("page")).toBe(true);
    expect(yElements.has("hero")).toBe(true);
    // Old elements should be gone
    expect(yElements.has("container")).toBe(false);
    expect(yElements.has("heading")).toBe(false);

    provider.destroy();
  });
});
