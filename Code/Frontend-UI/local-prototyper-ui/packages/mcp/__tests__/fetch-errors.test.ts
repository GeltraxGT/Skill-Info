import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

/**
 * MCP server fetch error handling tests — validates that each tool returns
 * graceful error messages for network failures, non-200 status codes,
 * JSON parse errors, and timeouts.
 */

// Mock MCP SDK
vi.mock("@modelcontextprotocol/sdk/server/mcp.js", () => {
  const toolHandlers = new Map<string, Function>();
  return {
    McpServer: vi.fn().mockImplementation(() => ({
      tool: vi.fn((name: string, _desc: string, ...rest: unknown[]) => {
        // The handler is always the last argument
        const handler = rest[rest.length - 1] as Function;
        toolHandlers.set(name, handler);
      }),
      resource: vi.fn(),
      prompt: vi.fn(),
      connect: vi.fn(),
      _toolHandlers: toolHandlers,
    })),
    ResourceTemplate: vi.fn(),
  };
});

vi.mock("@modelcontextprotocol/sdk/server/stdio.js", () => ({
  StdioServerTransport: vi.fn(),
}));

vi.mock("@modelcontextprotocol/sdk/server/completable.js", () => ({
  completable: vi.fn((schema: unknown) => schema),
}));

// ---------------------------------------------------------------------------
// Test helpers
// ---------------------------------------------------------------------------

let toolHandlers: Map<string, Function>;

async function getToolHandlers() {
  const mod = await import("@modelcontextprotocol/sdk/server/mcp.js");
  // Load the server module which registers the tools
  await import("../src/index.js");
  const MockedMcpServer = mod.McpServer as unknown as {
    mock: {
      results: Array<{ value: { _toolHandlers: Map<string, Function> } }>;
    };
  };
  return MockedMcpServer.mock.results[0].value._toolHandlers;
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("MCP server fetch error handling", () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  // -----------------------------------------------------------------------
  // list_components error handling
  // -----------------------------------------------------------------------

  describe("list_components", () => {
    it("returns isError on network failure", async () => {
      globalThis.fetch = vi
        .fn()
        .mockRejectedValue(new TypeError("Failed to fetch"));
      const handlers = await getToolHandlers();
      const handler = handlers.get("list_components");
      expect(handler).toBeDefined();

      const result = await handler!({});
      expect(result.isError).toBe(true);
      expect(result.content[0].text).toContain("Error");
    });

    it("returns isError on non-200 status", async () => {
      globalThis.fetch = vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
        statusText: "Internal Server Error",
      });
      const handlers = await getToolHandlers();
      const handler = handlers.get("list_components");

      const result = await handler!({});
      expect(result.isError).toBe(true);
    });
  });

  // -----------------------------------------------------------------------
  // get_component error handling
  // -----------------------------------------------------------------------

  describe("get_component", () => {
    it("returns isError for non-existent component", async () => {
      globalThis.fetch = vi
        .fn()
        .mockRejectedValue(new Error("HTTP 404: Not Found"));
      const handlers = await getToolHandlers();
      const handler = handlers.get("get_component");
      expect(handler).toBeDefined();

      const result = await handler!({
        component: "nonexistent",
        sections: "all",
      });
      expect(result.isError).toBe(true);
      expect(result.content[0].text).toContain("nonexistent");
    });

    it("returns partial results when one of batch fails", async () => {
      let callCount = 0;
      globalThis.fetch = vi.fn().mockImplementation(async (url: string) => {
        callCount++;
        if (url.includes("/llms/button")) {
          return {
            ok: true,
            text: async () => "# Button\n\nA button component",
          };
        }
        throw new Error("HTTP 404: Not Found");
      });

      const handlers = await getToolHandlers();
      const handler = handlers.get("get_component");

      const result = await handler!({
        component: "button,nonexistent",
        sections: "all",
      });
      // Should not be an error since we got partial results
      expect(result.isError).toBeUndefined();
      expect(result.content[0].text).toContain("Button");
      expect(result.content[0].text).toContain("nonexistent");
    });

    it("returns isError when all components fail", async () => {
      globalThis.fetch = vi
        .fn()
        .mockRejectedValue(new Error("HTTP 500: Server Error"));

      const handlers = await getToolHandlers();
      const handler = handlers.get("get_component");

      const result = await handler!({
        component: "bad1,bad2",
        sections: "all",
      });
      expect(result.isError).toBe(true);
    });

    it("rejects more than 5 components", async () => {
      globalThis.fetch = vi.fn();
      const handlers = await getToolHandlers();
      const handler = handlers.get("get_component");

      const result = await handler!({
        component: "a,b,c,d,e,f",
        sections: "all",
      });
      expect(result.isError).toBe(true);
      expect(result.content[0].text).toContain("Maximum 5");
    });

    it("rejects empty component name", async () => {
      globalThis.fetch = vi.fn();
      const handlers = await getToolHandlers();
      const handler = handlers.get("get_component");

      const result = await handler!({
        component: "",
        sections: "all",
      });
      expect(result.isError).toBe(true);
    });
  });

  // -----------------------------------------------------------------------
  // get_theme error handling
  // -----------------------------------------------------------------------

  describe("get_theme", () => {
    it("returns isError on fetch failure", async () => {
      globalThis.fetch = vi
        .fn()
        .mockRejectedValue(new TypeError("Failed to fetch"));
      const handlers = await getToolHandlers();
      const handler = handlers.get("get_theme");

      const result = await handler!({});
      expect(result.isError).toBe(true);
      expect(result.content[0].text).toContain("Error");
    });
  });

  // -----------------------------------------------------------------------
  // search_docs error handling
  // -----------------------------------------------------------------------

  describe("search_docs", () => {
    it("returns isError on complete failure", async () => {
      globalThis.fetch = vi.fn().mockRejectedValue(new Error("Network error"));
      const handlers = await getToolHandlers();
      const handler = handlers.get("search_docs");

      const result = await handler!({ query: "button" });
      expect(result.isError).toBe(true);
      expect(result.content[0].text).toContain("Error");
    });
  });

  // -----------------------------------------------------------------------
  // get_install_command error handling
  // -----------------------------------------------------------------------

  describe("get_install_command", () => {
    it("returns isError on network failure", async () => {
      globalThis.fetch = vi
        .fn()
        .mockRejectedValue(new TypeError("Failed to fetch"));
      const handlers = await getToolHandlers();
      const handler = handlers.get("get_install_command");

      const result = await handler!({ components: "button" });
      expect(result.isError).toBe(true);
    });
  });

  // -----------------------------------------------------------------------
  // Timeout handling
  // -----------------------------------------------------------------------

  describe("timeout handling", () => {
    it("handles AbortError from timeout", async () => {
      globalThis.fetch = vi
        .fn()
        .mockRejectedValue(
          new DOMException("The operation was aborted", "AbortError"),
        );
      const handlers = await getToolHandlers();
      const handler = handlers.get("list_components");

      const result = await handler!({});
      expect(result.isError).toBe(true);
    });
  });

  // -----------------------------------------------------------------------
  // JSON parse failure
  // -----------------------------------------------------------------------

  describe("JSON parse failure", () => {
    it("handles invalid JSON from index endpoint", async () => {
      globalThis.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => {
          throw new SyntaxError("Unexpected token");
        },
      });
      const handlers = await getToolHandlers();
      const handler = handlers.get("list_components");

      const result = await handler!({});
      expect(result.isError).toBe(true);
    });
  });

  // -----------------------------------------------------------------------
  // search_docs fallback: API fails → llms.txt search succeeds
  // -----------------------------------------------------------------------

  describe("search_docs fallback", () => {
    it("falls back to llms.txt when API search fails", async () => {
      let callCount = 0;
      globalThis.fetch = vi.fn().mockImplementation(async (url: string) => {
        callCount++;
        // First call: /api/search → fails (non-200)
        if (url.includes("/api/search")) {
          return {
            ok: false,
            status: 500,
            statusText: "Internal Server Error",
            json: async () => {
              throw new Error("Server Error");
            },
          };
        }
        // Second call: /llms.txt → succeeds with searchable content
        if (url.includes("/llms.txt")) {
          return {
            ok: true,
            text: async () =>
              "# Prototyper UI\n- button: A versatile button component\n- dialog: Modal dialog overlay\n- input: Text input field",
          };
        }
        throw new Error("Unexpected URL: " + url);
      });

      const handlers = await getToolHandlers();
      const handler = handlers.get("search_docs");

      const result = await handler!({ query: "button" });
      // Should succeed via fallback, not error
      expect(result.isError).toBeUndefined();
      expect(result.content[0].text).toContain("button");
    });

    it("fallback returns no results message when query has no matches", async () => {
      globalThis.fetch = vi.fn().mockImplementation(async (url: string) => {
        if (url.includes("/api/search")) {
          return {
            ok: false,
            status: 500,
            statusText: "Internal Server Error",
            json: async () => {
              throw new Error("Server Error");
            },
          };
        }
        if (url.includes("/llms.txt")) {
          return {
            ok: true,
            text: async () => "# Prototyper UI\n- button: A button\n",
          };
        }
        throw new Error("Unexpected URL: " + url);
      });

      const handlers = await getToolHandlers();
      const handler = handlers.get("search_docs");

      const result = await handler!({ query: "zzzznonexistent" });
      expect(result.content[0].text).toContain("No results");
    });
  });

  // -----------------------------------------------------------------------
  // get_ui_catalog error handling
  // -----------------------------------------------------------------------

  describe("get_ui_catalog", () => {
    it("returns isError on fetch failure", async () => {
      globalThis.fetch = vi
        .fn()
        .mockRejectedValue(new TypeError("Failed to fetch"));
      const handlers = await getToolHandlers();
      const handler = handlers.get("get_ui_catalog");

      const result = await handler!({});
      expect(result.isError).toBe(true);
      expect(result.content[0].text).toContain("Error");
    });
  });

  // -----------------------------------------------------------------------
  // get_ui_prompt error handling
  // -----------------------------------------------------------------------

  describe("get_ui_prompt", () => {
    it("returns isError on fetch failure", async () => {
      globalThis.fetch = vi
        .fn()
        .mockRejectedValue(new TypeError("Failed to fetch"));
      const handlers = await getToolHandlers();
      const handler = handlers.get("get_ui_prompt");

      const result = await handler!({});
      expect(result.isError).toBe(true);
      expect(result.content[0].text).toContain("Error");
    });
  });

  // -----------------------------------------------------------------------
  // get_ui_schema error handling
  // -----------------------------------------------------------------------

  describe("get_ui_schema", () => {
    it("returns isError on fetch failure", async () => {
      globalThis.fetch = vi
        .fn()
        .mockRejectedValue(new TypeError("Failed to fetch"));
      const handlers = await getToolHandlers();
      const handler = handlers.get("get_ui_schema");

      const result = await handler!({});
      expect(result.isError).toBe(true);
      expect(result.content[0].text).toContain("Error");
    });
  });
});
