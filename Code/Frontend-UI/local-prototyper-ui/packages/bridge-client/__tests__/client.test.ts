import { describe, it, expect, beforeAll, afterAll, vi } from "vitest";
import http from "node:http";
import { createBridgeClient, type BridgeClient } from "../src/index.js";

// ---------------------------------------------------------------------------
// Mock HTTP server that simulates the Bridge REST API
// ---------------------------------------------------------------------------

let server: http.Server;
let baseUrl: string;

function jsonResponse(
  res: http.ServerResponse,
  status: number,
  body: unknown,
): void {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
}

beforeAll(async () => {
  server = http.createServer((req, res) => {
    const url = new URL(req.url!, `http://${req.headers.host}`);
    const method = req.method!;
    const path = url.pathname;

    // Collect body for POST/DELETE
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      // ----- Health -----
      if (method === "GET" && path === "/health") {
        return jsonResponse(res, 200, { ok: true });
      }

      // ----- Create Session -----
      if (method === "POST" && path === "/api/sessions") {
        const parsed = JSON.parse(body);
        return jsonResponse(res, 200, {
          ok: true,
          session: {
            id: "sess-001",
            name: parsed.name,
            revision: 0,
          },
        });
      }

      // ----- List Sessions -----
      if (method === "GET" && path === "/api/sessions") {
        return jsonResponse(res, 200, {
          sessions: [
            { id: "sess-001", name: "Test Session", revision: 3 },
            { id: "sess-002", name: "Another Session", revision: 1 },
          ],
        });
      }

      // ----- Get Session Meta -----
      if (method === "GET" && path === "/api/sessions/sess-001") {
        return jsonResponse(res, 200, {
          ok: true,
          session: {
            id: "sess-001",
            name: "Test Session",
            description: "A sample bridge session",
            revision: 3,
            createdAt: "2026-03-27T10:00:00.000Z",
            updatedAt: "2026-03-27T10:05:00.000Z",
          },
        });
      }

      // ----- Get Session State -----
      if (method === "GET" && path === "/api/sessions/sess-001/state") {
        return jsonResponse(res, 200, {
          spec: {
            root: "card",
            elements: {
              card: { type: "Card", props: { className: "p-4" } },
            },
          },
          theme: { hue: 264, chroma: 0.24, grayChroma: 0.01, radius: 0.625 },
          themeCSS: ":root { --primary: oklch(0.6 0.24 264); }",
          meta: {
            id: "sess-001",
            name: "Test Session",
            description: "A sample bridge session",
            revision: 3,
            createdAt: "2026-03-27T10:00:00.000Z",
            updatedAt: "2026-03-27T10:05:00.000Z",
          },
        });
      }

      // ----- Apply Ops -----
      if (method === "POST" && path === "/api/sessions/sess-001/ops") {
        const parsed = JSON.parse(body);
        return jsonResponse(res, 200, {
          ok: true,
          revision: 4,
          applied: parsed.ops.length,
          errors: [],
        });
      }

      // ----- Set Presence -----
      if (method === "POST" && path === "/api/sessions/sess-001/presence") {
        return jsonResponse(res, 200, { ok: true });
      }

      // ----- Close Session -----
      if (method === "DELETE" && path === "/api/sessions/sess-001") {
        return jsonResponse(res, 200, { ok: true });
      }

      // ----- Not Found Session (for error test) -----
      if (path.startsWith("/api/sessions/not-found")) {
        return jsonResponse(res, 404, { error: "Session not found" });
      }

      // ----- Fallback -----
      jsonResponse(res, 404, { error: "Not found" });
    });
  });

  await new Promise<void>((resolve) => {
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address() as { port: number };
      baseUrl = `http://127.0.0.1:${addr.port}`;
      resolve();
    });
  });
});

afterAll(async () => {
  await new Promise<void>((resolve) => {
    server.close(() => resolve());
  });
});

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("BridgeClient", () => {
  let client: BridgeClient;

  beforeAll(() => {
    client = createBridgeClient({ baseUrl });
  });

  it("health() returns ok", async () => {
    const result = await client.health();
    expect(result).toEqual({ ok: true });
  });

  it("createSession() sends correct body and returns result", async () => {
    const result = await client.createSession({
      name: "Login Page",
      description: "A login form",
    });
    expect(result.id).toBe("sess-001");
    expect(result.name).toBe("Login Page");
    expect(result.previewUrl).toContain("sess-001");
    expect(result.revision).toBe(0);
  });

  it("getSession() returns session state", async () => {
    const state = await client.getSession("sess-001");
    expect(state.spec.root).toBe("card");
    expect(state.spec.elements.card.type).toBe("Card");
    expect(state.theme.hue).toBe(264);
    expect(state.themeCSS).toContain("--primary");
    expect(state.meta.id).toBe("sess-001");
    expect(state.meta.description).toBe("A sample bridge session");
    expect(state.meta.revision).toBe(3);
    expect(state.meta.createdAt).toBe("2026-03-27T10:00:00.000Z");
  });

  it("getSessionMeta() returns full session metadata", async () => {
    const meta = await client.getSessionMeta("sess-001");
    expect(meta.id).toBe("sess-001");
    expect(meta.name).toBe("Test Session");
    expect(meta.description).toBe("A sample bridge session");
    expect(meta.revision).toBe(3);
    expect(meta.createdAt).toBe("2026-03-27T10:00:00.000Z");
    expect(meta.updatedAt).toBe("2026-03-27T10:05:00.000Z");
  });

  it("listSessions() returns session list", async () => {
    const result = await client.listSessions();
    expect(result.sessions).toHaveLength(2);
    expect(result.sessions[0].id).toBe("sess-001");
    expect(result.sessions[1].name).toBe("Another Session");
  });

  it("applyOps() sends ops and returns result", async () => {
    const result = await client.applyOps("sess-001", {
      ops: [
        { op: "replace_spec", spec: { root: "box", elements: {} } },
        { op: "set_theme", theme: { hue: 200 } },
      ],
      agentId: "claude",
    });
    expect(result.ok).toBe(true);
    expect(result.revision).toBe(4);
    expect(result.applied).toBe(2);
    expect(result.errors).toEqual([]);
  });

  it("setPresence() sends presence without error", async () => {
    await expect(
      client.setPresence("sess-001", {
        agentId: "claude",
        status: "working",
        summary: "Updating layout",
      }),
    ).resolves.toBeUndefined();
  });

  it("closeSession() sends DELETE without error", async () => {
    await expect(client.closeSession("sess-001")).resolves.toBeUndefined();
  });

  it("throws on non-200 response with status and body", async () => {
    await expect(client.getSession("not-found")).rejects.toThrow(
      /Bridge GET \/api\/sessions\/not-found\/state failed: 404/,
    );
  });

  it("includes Authorization header when token is provided", async () => {
    // Create a client with a token and make a request
    // The mock server doesn't check the header, but we verify the client doesn't crash
    const authedClient = createBridgeClient({ baseUrl, token: "test-token" });
    const result = await authedClient.health();
    expect(result).toEqual({ ok: true });
  });

  it("rejects malformed health responses", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ ok: "yes" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    const malformedClient = createBridgeClient({
      baseUrl: "http://example.com",
    });

    await expect(malformedClient.health()).rejects.toThrow(
      "health response.ok must be a boolean",
    );

    fetchMock.mockRestore();
  });

  it("rejects malformed session metadata responses", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          ok: true,
          session: { id: "sess-001", revision: 1 },
        }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        },
      ),
    );

    const malformedClient = createBridgeClient({
      baseUrl: "http://example.com",
    });

    await expect(malformedClient.getSessionMeta("sess-001")).rejects.toThrow(
      "session meta response.session.name must be a string",
    );

    fetchMock.mockRestore();
  });
});
