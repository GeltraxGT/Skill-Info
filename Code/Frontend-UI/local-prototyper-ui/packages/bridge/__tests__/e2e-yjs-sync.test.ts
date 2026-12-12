// =============================================================================
// E2E Tests — Yjs WebSocket Sync via HocuspocusProvider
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
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bridge-e2e-yjs-"));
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

async function createSession(name?: string): Promise<string> {
  const res = await post("/api/sessions", { name: name ?? "Yjs Test" });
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
    // Suppress noisy console output in tests
    quiet: true,
  });
  return { provider, doc };
}

function waitForSync(provider: HocuspocusProvider): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    const timeout = setTimeout(() => {
      reject(new Error("Sync timed out"));
    }, 10_000);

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

/** Read spec from a Y.Doc (same structure as yDocToSpec). */
function readSpecFromDoc(doc: Y.Doc): {
  root: string;
  elements: Record<string, unknown>;
} {
  const ySpec = doc.getMap("spec");
  const root = (ySpec.get("root") as string) ?? "";
  const yElements = ySpec.get("elements") as Y.Map<Y.Map<unknown>> | undefined;
  const elements: Record<string, unknown> = {};
  if (yElements) {
    yElements.forEach((yEl, key) => {
      const type = yEl.get("type") as string;
      const yProps = yEl.get("props") as Y.Map<unknown> | undefined;
      const props: Record<string, unknown> = {};
      if (yProps)
        yProps.forEach((v, k) => {
          props[k] = v;
        });
      const yChildren = yEl.get("children") as Y.Array<string> | undefined;
      const children = yChildren ? yChildren.toArray() : [];
      elements[key] = {
        type,
        props,
        ...(children.length > 0 ? { children } : {}),
      };
    });
  }
  return { root, elements };
}

/** Read theme from a Y.Doc. */
function readThemeFromDoc(doc: Y.Doc): Record<string, unknown> {
  const yTheme = doc.getMap("theme");
  const result: Record<string, unknown> = {};
  yTheme.forEach((v, k) => {
    result[k] = v;
  });
  return result;
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("E2E: Yjs WebSocket sync", () => {
  it("client connects via HocuspocusProvider and onSynced fires", async () => {
    const sessionId = await createSession("Sync Connect");
    const { provider } = connectProvider(sessionId);

    await waitForSync(provider);
    expect(provider.isSynced).toBe(true);

    provider.destroy();
  });

  it("create session via REST — client receives spec via Y.Doc", async () => {
    const sessionId = await createSession("Spec Sync");
    const { provider, doc } = connectProvider(sessionId);

    await waitForSync(provider);

    const spec = readSpecFromDoc(doc);
    // Default spec has root: "container" and elements "container" + "heading"
    expect(spec.root).toBe("container");
    expect(spec.elements["container"]).toBeDefined();
    expect(spec.elements["heading"]).toBeDefined();

    provider.destroy();
  });

  it("apply ops via REST — client Y.Doc updates automatically", async () => {
    const sessionId = await createSession("Op Sync");
    const { provider, doc } = connectProvider(sessionId);

    await waitForSync(provider);

    // Apply an op via REST
    await post(`/api/sessions/${sessionId}/ops`, {
      ops: [
        {
          op: "add_element",
          key: "synced-btn",
          element: { type: "Button", props: { label: "Synced!" } },
          parentKey: "container",
        },
      ],
    });

    // Wait a moment for the Yjs update to propagate
    await new Promise((r) => setTimeout(r, 200));

    const spec = readSpecFromDoc(doc);
    expect(spec.elements["synced-btn"]).toBeDefined();
    expect((spec.elements["synced-btn"] as { type: string }).type).toBe(
      "Button",
    );

    provider.destroy();
  });

  it("read spec from Y.Doc matches what was applied via REST", async () => {
    const customSpec = {
      root: "wrapper",
      elements: {
        wrapper: {
          type: "Card",
          props: { className: "p-8" },
          children: ["title"],
        },
        title: { type: "Heading", props: { level: 1, children: "Custom" } },
      },
    };

    const res = await post("/api/sessions", {
      name: "Custom Spec",
      spec: customSpec,
    });
    const { session } = await res.json();
    const sessionId = session.id;

    const { provider, doc } = connectProvider(sessionId);
    await waitForSync(provider);

    const spec = readSpecFromDoc(doc);
    expect(spec.root).toBe("wrapper");
    expect(spec.elements["wrapper"]).toBeDefined();
    expect((spec.elements["wrapper"] as { type: string }).type).toBe("Card");
    expect(spec.elements["title"]).toBeDefined();

    provider.destroy();
  });

  it("two clients connected — both see the same state", async () => {
    const sessionId = await createSession("Two Clients");
    const c1 = connectProvider(sessionId);
    const c2 = connectProvider(sessionId);

    await Promise.all([waitForSync(c1.provider), waitForSync(c2.provider)]);

    // Apply op via REST
    await post(`/api/sessions/${sessionId}/ops`, {
      ops: [
        {
          op: "add_element",
          key: "shared-el",
          element: { type: "Badge", props: { text: "shared" } },
          parentKey: "container",
        },
      ],
    });

    await new Promise((r) => setTimeout(r, 300));

    const spec1 = readSpecFromDoc(c1.doc);
    const spec2 = readSpecFromDoc(c2.doc);

    expect(spec1.elements["shared-el"]).toBeDefined();
    expect(spec2.elements["shared-el"]).toBeDefined();
    expect((spec1.elements["shared-el"] as { type: string }).type).toBe(
      "Badge",
    );
    expect((spec2.elements["shared-el"] as { type: string }).type).toBe(
      "Badge",
    );

    c1.provider.destroy();
    c2.provider.destroy();
  });

  it("apply ops while client connected — observeDeep fires", async () => {
    const sessionId = await createSession("ObserveDeep");
    const { provider, doc } = connectProvider(sessionId);

    await waitForSync(provider);

    const events: string[] = [];
    const ySpec = doc.getMap("spec");
    ySpec.observeDeep(() => {
      events.push("change");
    });

    // Apply an op
    await post(`/api/sessions/${sessionId}/ops`, {
      ops: [
        {
          op: "add_element",
          key: "observe-el",
          element: { type: "Text", props: { children: "Observed" } },
          parentKey: "container",
        },
      ],
    });

    await new Promise((r) => setTimeout(r, 300));

    expect(events.length).toBeGreaterThan(0);

    provider.destroy();
  });

  it("theme update via ops — client theme Y.Map updates", async () => {
    const sessionId = await createSession("Theme Sync");
    const { provider, doc } = connectProvider(sessionId);

    await waitForSync(provider);

    // Apply a theme op
    await post(`/api/sessions/${sessionId}/ops`, {
      ops: [{ op: "set_theme", theme: { hue: 42, chroma: 0.3 } }],
    });

    await new Promise((r) => setTimeout(r, 200));

    const theme = readThemeFromDoc(doc);
    expect(theme.hue).toBe(42);
    expect(theme.chroma).toBe(0.3);

    provider.destroy();
  });

  it("disconnect and reconnect — client re-syncs with latest state", async () => {
    const sessionId = await createSession("Reconnect");
    const c1 = connectProvider(sessionId);
    await waitForSync(c1.provider);

    // Apply op while connected
    await post(`/api/sessions/${sessionId}/ops`, {
      ops: [
        {
          op: "add_element",
          key: "before-disconnect",
          element: { type: "Box", props: {} },
          parentKey: "container",
        },
      ],
    });
    await new Promise((r) => setTimeout(r, 200));

    // Disconnect
    c1.provider.destroy();

    // Apply op while disconnected
    await post(`/api/sessions/${sessionId}/ops`, {
      ops: [
        {
          op: "add_element",
          key: "while-disconnected",
          element: { type: "Text", props: { children: "Missed" } },
          parentKey: "container",
        },
      ],
    });

    // Reconnect
    const c2 = connectProvider(sessionId);
    await waitForSync(c2.provider);

    // Wait for sync to settle
    await new Promise((r) => setTimeout(r, 200));

    const spec = readSpecFromDoc(c2.doc);
    expect(spec.elements["before-disconnect"]).toBeDefined();
    expect(spec.elements["while-disconnected"]).toBeDefined();

    c2.provider.destroy();
  });
});
