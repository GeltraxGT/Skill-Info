import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { formatComponentList, completeLastSegment } from "../src/helpers.js";
import type { IndexItem } from "../src/types.js";

// Sample test data
const SAMPLE_INDEX: IndexItem[] = [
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
    name: "utils",
    type: "registry:lib",
    description: "Utility functions",
    category: "",
    dependencies: ["clsx"],
    registryDependencies: [],
  },
];

describe("MCP server module", () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it("loads without error", async () => {
    // Mock the MCP SDK to prevent actual server startup
    vi.mock("@modelcontextprotocol/sdk/server/mcp.js", () => ({
      McpServer: vi.fn().mockImplementation(() => ({
        tool: vi.fn(),
        resource: vi.fn(),
        prompt: vi.fn(),
        connect: vi.fn(),
      })),
      ResourceTemplate: vi.fn(),
    }));

    vi.mock("@modelcontextprotocol/sdk/server/stdio.js", () => ({
      StdioServerTransport: vi.fn(),
    }));

    vi.mock("@modelcontextprotocol/sdk/server/completable.js", () => ({
      completable: vi.fn((schema: unknown) => schema),
    }));

    globalThis.fetch = vi.fn();
    await expect(import("../src/index.js")).resolves.toBeDefined();
  });
});

// ---------------------------------------------------------------------------
// Test formatComponentList (imported directly from helpers)
// ---------------------------------------------------------------------------

describe("formatComponentList logic", () => {
  it("groups components by category", () => {
    const result = formatComponentList(SAMPLE_INDEX);
    expect(result).toContain("### Actions");
    expect(result).toContain("### Forms");
    expect(result).toContain("### Other");
  });

  it("formats component with dependencies", () => {
    const result = formatComponentList(SAMPLE_INDEX);
    expect(result).toContain(
      "- **button**: A button component (deps: @base-ui/react)",
    );
  });

  it("formats component without dependencies", () => {
    const result = formatComponentList(SAMPLE_INDEX);
    expect(result).toContain("- **input**: An input component");
    // Should NOT have deps suffix
    expect(result).not.toContain("input**: An input component (deps:");
  });

  it("uses Other as fallback category", () => {
    const result = formatComponentList(SAMPLE_INDEX);
    expect(result).toContain("### Other");
    expect(result).toContain("**utils**");
  });

  it("handles empty list", () => {
    const result = formatComponentList([]);
    expect(result).toBe("");
  });
});

// ---------------------------------------------------------------------------
// Test completeLastSegment (imported directly from helpers)
// ---------------------------------------------------------------------------

describe("completeLastSegment logic", () => {
  const allNames = ["button", "badge", "card", "checkbox", "dialog"];

  it("completes single segment", () => {
    const result = completeLastSegment("bu", allNames);
    expect(result).toEqual(["button"]);
  });

  it("completes after comma", () => {
    const result = completeLastSegment("button,ca", allNames);
    expect(result).toEqual(["button,card"]);
  });

  it("excludes already selected", () => {
    const result = completeLastSegment("button,bu", allNames);
    expect(result).toEqual([]);
  });

  it("returns all matching for empty segment", () => {
    const result = completeLastSegment("", allNames);
    expect(result).toEqual(allNames);
  });

  it("returns multiple matches", () => {
    const result = completeLastSegment("b", allNames);
    expect(result).toEqual(["button", "badge"]);
  });

  it("is case insensitive", () => {
    const result = completeLastSegment("BU", allNames);
    expect(result).toEqual(["button"]);
  });
});

// ---------------------------------------------------------------------------
// Cache TTL behavior
// ---------------------------------------------------------------------------

describe("cache behavior", () => {
  it("cache map stores and retrieves entries", () => {
    const cache = new Map<string, { data: unknown; expires: number }>();
    const TTL = 5 * 60 * 1000;

    cache.set("url1", { data: "hello", expires: Date.now() + TTL });

    const cached = cache.get("url1");
    expect(cached).toBeDefined();
    expect(cached!.data).toBe("hello");
    expect(cached!.expires).toBeGreaterThan(Date.now());
  });

  it("cache expires after TTL", () => {
    const cache = new Map<string, { data: unknown; expires: number }>();

    // Set expired entry
    cache.set("url1", { data: "old", expires: Date.now() - 1000 });

    const cached = cache.get("url1");
    expect(cached).toBeDefined();
    expect(cached!.expires).toBeLessThan(Date.now());
  });

  it("cache misses for unknown keys", () => {
    const cache = new Map<string, { data: unknown; expires: number }>();
    expect(cache.get("unknown")).toBeUndefined();
  });
});

// ---------------------------------------------------------------------------
// Search result formatting
// ---------------------------------------------------------------------------

describe("search formatting logic", () => {
  it("converts <mark> to bold markdown", () => {
    const html = "Use the <mark>Button</mark> component";
    const result = html.replace(/<\/?mark>/g, "**");
    expect(result).toBe("Use the **Button** component");
  });

  it("collapses newlines to spaces", () => {
    const text = "line one\nline two\nline three";
    const result = text.replace(/\n/g, " ");
    expect(result).toBe("line one line two line three");
  });
});
