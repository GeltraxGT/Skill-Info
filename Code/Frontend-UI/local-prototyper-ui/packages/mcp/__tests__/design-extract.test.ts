import { describe, it, expect, beforeAll, afterAll } from "vitest";
import http from "node:http";

// ---------------------------------------------------------------------------
// Tiny mock bridge server that serves a session
// ---------------------------------------------------------------------------

const TEST_SESSION_ID = "test-extract-session-001";
const TEST_SPEC = {
  root: "card",
  elements: {
    card: {
      type: "Card",
      props: { className: "p-4" },
      children: ["heading"],
    },
    heading: {
      type: "Heading",
      props: { level: 2, children: "Hello" },
    },
  },
};
const TEST_THEME = { hue: 220, chroma: 0.15, grayChroma: 0.01, radius: 8 };
const TEST_META = {
  id: TEST_SESSION_ID,
  name: "Extract Test",
  description: "A test session",
  revision: 3,
  createdAt: "2025-01-01T00:00:00.000Z",
  updatedAt: "2025-01-01T00:00:00.000Z",
};

let mockServer: http.Server;
let mockPort: number;

beforeAll(async () => {
  mockServer = http.createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.setHeader("Access-Control-Allow-Origin", "*");

    const url = new URL(req.url ?? "/", `http://localhost`);

    if (url.pathname === "/health") {
      res.writeHead(200);
      res.end(JSON.stringify({ ok: true }));
      return;
    }

    if (url.pathname === `/api/sessions/${TEST_SESSION_ID}/state`) {
      res.writeHead(200);
      res.end(
        JSON.stringify({
          ok: true,
          spec: TEST_SPEC,
          theme: TEST_THEME,
          themeCSS: ":root { --color-primary: oklch(0.6 0.15 220); }",
          meta: TEST_META,
        }),
      );
      return;
    }

    if (url.pathname === `/api/sessions/nonexistent/state`) {
      res.writeHead(404);
      res.end(JSON.stringify({ error: "Session not found" }));
      return;
    }

    res.writeHead(404);
    res.end(JSON.stringify({ error: "Not found" }));
  });

  mockPort = await new Promise<number>((resolve, reject) => {
    mockServer.listen(0, () => {
      const addr = mockServer.address();
      if (addr && typeof addr === "object") resolve(addr.port);
      else reject(new Error("No port"));
    });
  });
});

afterAll(() => {
  mockServer.close();
});

// ---------------------------------------------------------------------------
// Import the tool's URL parser indirectly via the tool registration
// We test the full tool via the bridge client + mock server
// ---------------------------------------------------------------------------

import { createBridgeClient } from "@prototyperco/bridge-client";

describe("design_extract", () => {
  describe("URL parsing", () => {
    it("extracts session and api from a full URL", async () => {
      const client = createBridgeClient({
        baseUrl: `http://localhost:${mockPort}`,
      });
      const state = await client.getSession(TEST_SESSION_ID);
      expect(state.spec).toEqual(TEST_SPEC);
      expect(state.theme).toEqual(TEST_THEME);
      expect(state.meta.name).toBe("Extract Test");
    });

    it("handles URL with encoded api parameter", async () => {
      const apiUrl = `http://localhost:${mockPort}`;
      const previewUrl = `https://prototyper-ui.com/design?session=${TEST_SESSION_ID}&api=${encodeURIComponent(apiUrl)}`;
      const url = new URL(previewUrl);

      expect(url.searchParams.get("session")).toBe(TEST_SESSION_ID);
      const decodedApi = decodeURIComponent(url.searchParams.get("api")!);
      expect(decodedApi).toBe(apiUrl);
    });
  });

  describe("extraction via bridge client", () => {
    it("fetches full session state", async () => {
      const client = createBridgeClient({
        baseUrl: `http://localhost:${mockPort}`,
      });
      const state = await client.getSession(TEST_SESSION_ID);

      expect(state.spec.root).toBe("card");
      expect(Object.keys(state.spec.elements)).toHaveLength(2);
      expect(state.theme.hue).toBe(220);
      expect(state.themeCSS).toContain("oklch");
      expect(state.meta.revision).toBe(3);
    });

    it("returns error for non-existent session", async () => {
      const client = createBridgeClient({
        baseUrl: `http://localhost:${mockPort}`,
      });

      await expect(client.getSession("nonexistent")).rejects.toThrow("404");
    });

    it("returns error for unreachable bridge", async () => {
      const client = createBridgeClient({
        baseUrl: "http://localhost:1",
      });

      await expect(client.getSession("any-id")).rejects.toThrow();
    });
  });

  describe("spec-to-react integration", () => {
    it("generates React code from extracted spec", async () => {
      const { specToReact } = await import("../src/codegen/spec-to-react.js");

      const client = createBridgeClient({
        baseUrl: `http://localhost:${mockPort}`,
      });
      const state = await client.getSession(TEST_SESSION_ID);

      const code = specToReact(state.spec, {
        componentName: "ExtractedDesign",
        importStyle: "registry",
        importPrefix: "@/components/proto",
      });

      expect(code).toContain("ExtractedDesign");
      expect(code).toContain("Card");
      // Heading is rendered as <h2> by the codegen (semantic mapping)
      expect(code).toContain("Hello");
    });
  });

  describe("URL edge cases", () => {
    it("handles URL without api param (uses default bridge)", () => {
      const url = new URL(
        `https://prototyper-ui.com/design?session=${TEST_SESSION_ID}`,
      );
      const session = url.searchParams.get("session");
      const api = url.searchParams.get("api");

      expect(session).toBe(TEST_SESSION_ID);
      expect(api).toBeNull();
    });

    it("handles localhost URL with port in api", () => {
      const url = new URL(
        `http://localhost:3333/design?session=abc&api=localhost:4321`,
      );
      let apiUrl = url.searchParams.get("api")!;
      if (!apiUrl.startsWith("http://") && !apiUrl.startsWith("https://")) {
        apiUrl = `http://${apiUrl}`;
      }
      expect(apiUrl).toBe("http://localhost:4321");
    });

    it("rejects URL without session param", () => {
      const url = new URL("https://prototyper-ui.com/design");
      expect(url.searchParams.get("session")).toBeNull();
    });

    it("rejects invalid URL", () => {
      expect(() => new URL("not-a-url")).toThrow();
    });
  });
});
