import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

/**
 * MCP server handler tests — validates that each tool handler returns
 * correct data when the underlying HTTP fetches succeed.
 * Only HTTP fetches are mocked; handler logic is tested directly.
 */

// Mock MCP SDK to capture tool registrations
vi.mock("@modelcontextprotocol/sdk/server/mcp.js", () => {
  const toolHandlers = new Map<string, Function>();
  return {
    McpServer: vi.fn().mockImplementation(() => ({
      tool: vi.fn((name: string, _desc: string, ...rest: unknown[]) => {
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
// Sample data
// ---------------------------------------------------------------------------

const SAMPLE_INDEX = [
  {
    name: "button",
    type: "registry:ui",
    description: "A versatile button component",
    category: "Actions",
    dependencies: ["@base-ui/react"],
    registryDependencies: [],
    files: [],
  },
  {
    name: "dialog",
    type: "registry:ui",
    description: "Modal dialog overlay",
    category: "Overlays",
    dependencies: ["@base-ui/react"],
    registryDependencies: [],
    files: [],
  },
  {
    name: "input",
    type: "registry:ui",
    description: "Text input field",
    category: "Forms",
    dependencies: [],
    registryDependencies: [],
    files: [],
  },
  {
    name: "utils",
    type: "registry:lib",
    description: "Utility functions",
    category: "",
    dependencies: ["clsx"],
    registryDependencies: [],
    files: [],
  },
];

const SAMPLE_COMPONENT_DOCS = `# Button

A versatile button component.

## Full Component Source

\`\`\`tsx
export function Button() { return <button /> }
\`\`\`

## All Examples

\`\`\`tsx
<Button>Click me</Button>
\`\`\``;

const SAMPLE_SEARCH_RESULTS = [
  {
    id: "1",
    url: "/docs/components/button",
    type: "page",
    content: "The <mark>Button</mark> component",
  },
  {
    id: "2",
    url: "/docs/components/button#variants",
    type: "heading",
    content: "Button <mark>variants</mark>",
  },
];

const SAMPLE_THEME_CSS = `:root { --color-primary: oklch(0.6 0.2 260); }`;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

let toolHandlers: Map<string, Function>;

async function getToolHandlers() {
  const mod = await import("@modelcontextprotocol/sdk/server/mcp.js");
  await import("../src/index.js");
  const MockedMcpServer = mod.McpServer as unknown as {
    mock: {
      results: Array<{ value: { _toolHandlers: Map<string, Function> } }>;
    };
  };
  return MockedMcpServer.mock.results[0].value._toolHandlers;
}

function mockFetch(impl: (url: string) => Promise<unknown>) {
  globalThis.fetch = vi.fn().mockImplementation(impl);
}

function jsonResponse(data: unknown) {
  return {
    ok: true,
    json: async () => data,
    text: async () => JSON.stringify(data),
  };
}

function textResponse(text: string) {
  return { ok: true, text: async () => text };
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("MCP handler tests (happy path)", () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  // -------------------------------------------------------------------------
  // list_components
  // -------------------------------------------------------------------------

  describe("list_components", () => {
    it("returns array with name/description/category for each component", async () => {
      mockFetch(async (url: string) => {
        if (url.includes("/r/index.json")) return jsonResponse(SAMPLE_INDEX);
        throw new Error("Unexpected URL: " + url);
      });

      const handlers = await getToolHandlers();
      const handler = handlers.get("list_components");
      expect(handler).toBeDefined();

      const result = await handler!({});
      expect(result.isError).toBeUndefined();

      const text = result.content[0].text as string;
      // Should contain component names
      expect(text).toContain("button");
      expect(text).toContain("dialog");
      expect(text).toContain("input");
      // Should contain descriptions
      expect(text).toContain("A versatile button component");
      expect(text).toContain("Modal dialog overlay");
      // Should contain category headers
      expect(text).toContain("Actions");
      expect(text).toContain("Overlays");
      expect(text).toContain("Forms");
      // Should not include non-UI items (registry:lib)
      expect(text).not.toContain("Utility functions");
      // Should contain component count (3 UI components, not 4)
      expect(text).toContain("3 components available");
    });
  });

  // -------------------------------------------------------------------------
  // get_component (get_component_docs equivalent)
  // -------------------------------------------------------------------------

  describe("get_component", () => {
    it("returns markdown string containing component name for valid name", async () => {
      mockFetch(async (url: string) => {
        if (url.includes("/llms/button"))
          return textResponse(SAMPLE_COMPONENT_DOCS);
        if (url.includes("/r/index.json")) return jsonResponse(SAMPLE_INDEX);
        throw new Error("Unexpected URL: " + url);
      });

      const handlers = await getToolHandlers();
      const handler = handlers.get("get_component");
      expect(handler).toBeDefined();

      const result = await handler!({ component: "button", sections: "all" });
      expect(result.isError).toBeUndefined();

      const text = result.content[0].text as string;
      expect(text).toContain("Button");
      expect(text).toContain("Full Component Source");
      expect(text).toContain("All Examples");
    });

    it("returns only docs section when sections=docs", async () => {
      mockFetch(async (url: string) => {
        if (url.includes("/llms/button"))
          return textResponse(SAMPLE_COMPONENT_DOCS);
        if (url.includes("/r/index.json")) return jsonResponse(SAMPLE_INDEX);
        throw new Error("Unexpected URL: " + url);
      });

      const handlers = await getToolHandlers();
      const handler = handlers.get("get_component");

      const result = await handler!({ component: "button", sections: "docs" });
      const text = result.content[0].text as string;
      expect(text).toContain("Button");
      // Should NOT contain source or examples sections
      expect(text).not.toContain("Full Component Source");
      expect(text).not.toContain("All Examples");
    });

    it("returns error for invalid component name", async () => {
      mockFetch(async (url: string) => {
        if (url.includes("/llms/nonexistent")) {
          return { ok: false, status: 404, statusText: "Not Found" };
        }
        if (url.includes("/r/index.json")) return jsonResponse(SAMPLE_INDEX);
        throw new Error("Unexpected URL: " + url);
      });

      const handlers = await getToolHandlers();
      const handler = handlers.get("get_component");

      const result = await handler!({
        component: "nonexistent",
        sections: "all",
      });
      expect(result.isError).toBe(true);
      expect(result.content[0].text).toContain("nonexistent");
    });

    it("returns error for invalid name format (special chars)", async () => {
      mockFetch(async () => textResponse(""));

      const handlers = await getToolHandlers();
      const handler = handlers.get("get_component");

      const result = await handler!({
        component: "my_component!",
        sections: "all",
      });
      expect(result.isError).toBe(true);
      expect(result.content[0].text).toContain("Invalid component names");
    });
  });

  // -------------------------------------------------------------------------
  // search_docs
  // -------------------------------------------------------------------------

  describe("search_docs", () => {
    it("returns array of results via API search", async () => {
      mockFetch(async (url: string) => {
        if (url.includes("/api/search"))
          return jsonResponse(SAMPLE_SEARCH_RESULTS);
        throw new Error("Unexpected URL: " + url);
      });

      const handlers = await getToolHandlers();
      const handler = handlers.get("search_docs");
      expect(handler).toBeDefined();

      const result = await handler!({ query: "button" });
      expect(result.isError).toBeUndefined();

      const text = result.content[0].text as string;
      expect(text).toContain("Search results");
      expect(text).toContain("button");
      expect(text).toContain("Button");
    });

    it("returns no-results message for empty API result", async () => {
      mockFetch(async (url: string) => {
        if (url.includes("/api/search")) return jsonResponse([]);
        throw new Error("Unexpected URL: " + url);
      });

      const handlers = await getToolHandlers();
      const handler = handlers.get("search_docs");

      const result = await handler!({ query: "xyznonexistent" });
      expect(result.isError).toBeUndefined();

      const text = result.content[0].text as string;
      expect(text).toContain("No results");
    });

    it("falls back to llms.txt search when API fails", async () => {
      mockFetch(async (url: string) => {
        if (url.includes("/api/search")) {
          return {
            ok: false,
            status: 500,
            statusText: "Internal Server Error",
            json: async () => {
              throw new Error();
            },
          };
        }
        if (url.includes("/llms.txt")) {
          return textResponse(
            "# Prototyper UI\n- button: A versatile button\n- dialog: Modal overlay",
          );
        }
        throw new Error("Unexpected URL: " + url);
      });

      const handlers = await getToolHandlers();
      const handler = handlers.get("search_docs");

      const result = await handler!({ query: "button" });
      expect(result.isError).toBeUndefined();

      const text = result.content[0].text as string;
      expect(text).toContain("button");
    });
  });

  // -------------------------------------------------------------------------
  // get_install_command
  // -------------------------------------------------------------------------

  describe("get_install_command", () => {
    it("returns string containing npx for valid components", async () => {
      mockFetch(async (url: string) => {
        if (url.includes("/r/index.json")) return jsonResponse(SAMPLE_INDEX);
        throw new Error("Unexpected URL: " + url);
      });

      const handlers = await getToolHandlers();
      const handler = handlers.get("get_install_command");
      expect(handler).toBeDefined();

      const result = await handler!({ components: "button" });
      expect(result.isError).toBeFalsy();

      const text = result.content[0].text as string;
      expect(text).toContain("bunx");
      expect(text).toContain("button");
      expect(text).toContain("@prototyperco/cli");
    });

    it("returns error for empty components", async () => {
      mockFetch(async (url: string) => {
        if (url.includes("/r/index.json")) return jsonResponse(SAMPLE_INDEX);
        throw new Error("Unexpected URL: " + url);
      });

      const handlers = await getToolHandlers();
      const handler = handlers.get("get_install_command");

      const result = await handler!({ components: "" });
      expect(result.isError).toBe(true);
      expect(result.content[0].text).toContain("No component names");
    });

    it("reports unknown components alongside valid ones", async () => {
      mockFetch(async (url: string) => {
        if (url.includes("/r/index.json")) return jsonResponse(SAMPLE_INDEX);
        throw new Error("Unexpected URL: " + url);
      });

      const handlers = await getToolHandlers();
      const handler = handlers.get("get_install_command");

      const result = await handler!({ components: "button,nonexistent" });
      // Not a full error since "button" is valid
      expect(result.isError).toBe(false);

      const text = result.content[0].text as string;
      expect(text).toContain("bunx");
      expect(text).toContain("button");
      expect(text).toContain("Unknown component");
      expect(text).toContain("nonexistent");
    });

    it("handles multiple valid components", async () => {
      mockFetch(async (url: string) => {
        if (url.includes("/r/index.json")) return jsonResponse(SAMPLE_INDEX);
        throw new Error("Unexpected URL: " + url);
      });

      const handlers = await getToolHandlers();
      const handler = handlers.get("get_install_command");

      const result = await handler!({ components: "button,dialog" });
      expect(result.isError).toBeFalsy();

      const text = result.content[0].text as string;
      expect(text).toContain("bunx @prototyperco/cli add button dialog");
    });
  });

  // -------------------------------------------------------------------------
  // get_theme
  // -------------------------------------------------------------------------

  describe("get_theme", () => {
    it("returns CSS design tokens", async () => {
      mockFetch(async (url: string) => {
        if (url.includes("/prototyper-tokens.css"))
          return textResponse(SAMPLE_THEME_CSS);
        throw new Error("Unexpected URL: " + url);
      });

      const handlers = await getToolHandlers();
      const handler = handlers.get("get_theme");
      expect(handler).toBeDefined();

      const result = await handler!({});
      expect(result.isError).toBeUndefined();

      const text = result.content[0].text as string;
      expect(text).toContain("--color-primary");
      expect(text).toContain("oklch");
    });
  });
});
