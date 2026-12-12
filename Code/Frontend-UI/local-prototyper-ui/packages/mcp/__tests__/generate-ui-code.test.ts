import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { getCache } from "../src/cache.js";

// Test the generate_ui_code tool by directly calling its register function
// and capturing the handler via a mock McpServer.

describe("generate_ui_code tool", () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    // Clear the module-scoped cache between tests
    getCache().clear();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
    vi.restoreAllMocks();
  });

  function mockFetchWithIndex(items: unknown[]) {
    globalThis.fetch = vi.fn().mockImplementation((url: string) => {
      const urlStr = typeof url === "string" ? url : String(url);
      if (urlStr.includes("/r/index.json")) {
        return Promise.resolve({
          ok: true,
          status: 200,
          statusText: "OK",
          headers: new Headers({ "content-type": "application/json" }),
          text: () => Promise.resolve(JSON.stringify(items)),
          json: () => Promise.resolve(items),
        });
      }
      if (urlStr.includes("prototyper-tokens.css")) {
        return Promise.resolve({
          ok: true,
          status: 200,
          statusText: "OK",
          headers: new Headers(),
          text: () => Promise.resolve("--primary: oklch(44% 0.017 286);"),
          json: () => Promise.resolve({}),
        });
      }
      return Promise.resolve({
        ok: false,
        status: 404,
        statusText: "Not Found",
        headers: new Headers(),
        text: () => Promise.resolve("Not Found"),
      });
    });
  }

  const SAMPLE_INDEX = [
    {
      name: "button",
      type: "registry:ui",
      description: "A button component",
      category: "Actions",
      dependencies: ["@base-ui/react"],
      registryDependencies: [],
    },
    {
      name: "input",
      type: "registry:ui",
      description: "An input component",
      category: "Forms",
      dependencies: [],
      registryDependencies: [],
    },
    {
      name: "dialog",
      type: "registry:ui",
      description: "A dialog component",
      category: "Overlays",
      dependencies: ["@base-ui/react"],
      registryDependencies: ["button"],
    },
    {
      name: "card",
      type: "registry:ui",
      description: "A card component",
      category: "Layout",
      dependencies: [],
      registryDependencies: [],
    },
    {
      name: "form",
      type: "registry:ui",
      description: "A form component",
      category: "Forms",
      dependencies: [],
      registryDependencies: [],
    },
  ];

  async function getHandler(): Promise<Function> {
    // Create a mock server that captures the handler
    let handler: Function | undefined;
    const mockServer = {
      tool: (...args: unknown[]) => {
        // The handler is always the last argument
        const lastArg = args[args.length - 1];
        if (typeof lastArg === "function") {
          handler = lastArg;
        }
      },
    };

    // Dynamically import and call register
    const mod = await import("../src/tools/generate-ui-code.js");
    mod.register(mockServer as any);

    if (!handler) throw new Error("Handler was not registered");
    return handler;
  }

  it("returns valid code with correct imports for explicit components", async () => {
    mockFetchWithIndex(SAMPLE_INDEX);
    const handler = await getHandler();

    const result = await handler({
      prompt: "a product card with a button",
      components: ["button", "card"],
      includeForm: false,
    });

    const text = result.content[0].text;
    expect(text).toContain("Button");
    expect(text).toContain("Card");
    expect(text).toContain("@/components/proto/button");
    expect(text).toContain("@/components/proto/card");
    expect(text).toContain("bunx @prototyperco/cli add button card");
    expect(result.isError).toBeUndefined();
  });

  it("infers button from prompt keywords", async () => {
    mockFetchWithIndex(SAMPLE_INDEX);
    const handler = await getHandler();

    const result = await handler({
      prompt: "a click action button",
      components: undefined,
      includeForm: false,
    });

    const text = result.content[0].text;
    expect(text).toContain("button");
    expect(text).toContain("@/components/proto");
    expect(result.isError).toBeUndefined();
  });

  it("includes form setup when includeForm is true", async () => {
    mockFetchWithIndex(SAMPLE_INDEX);
    const handler = await getHandler();

    const result = await handler({
      prompt: "a form with inputs",
      components: ["form", "input"],
      includeForm: true,
    });

    const text = result.content[0].text;
    expect(text).toContain("handleSubmit");
    expect(text).toContain("formData");
    expect(result.isError).toBeUndefined();
  });

  it("filters out non-existent components from explicit list", async () => {
    mockFetchWithIndex(SAMPLE_INDEX);
    const handler = await getHandler();

    const result = await handler({
      prompt: "test",
      components: ["button", "nonexistent-widget"],
      includeForm: false,
    });

    const text = result.content[0].text;
    expect(text).toContain("button");
    expect(text).not.toContain("nonexistent-widget");
    expect(result.isError).toBeUndefined();
  });

  it("returns error when no components can be resolved", async () => {
    mockFetchWithIndex([]); // empty registry
    const handler = await getHandler();

    const result = await handler({
      prompt: "something random",
      components: undefined,
      includeForm: false,
    });

    expect(result.isError).toBe(true);
    expect(result.content[0].text).toContain("Could not determine");
  });
});
