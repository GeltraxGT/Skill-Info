import { describe, it, expect, beforeAll, afterAll } from "vitest";
import {
  createRegistryServer,
  type MockRegistryItem,
  type MockServer,
} from "./helpers/registry-server.js";

/**
 * Tests for index-based dependency resolution in CLI add.
 * Validates that /r/index.json is served and usable for dep resolution.
 */

const MOCK_UTILS: MockRegistryItem = {
  name: "utils",
  type: "registry:lib",
  dependencies: ["clsx", "tailwind-merge"],
  devDependencies: [],
  registryDependencies: [],
  files: [
    {
      path: "lib/utils.ts",
      type: "registry:lib",
      content: "export function cn() {}",
    },
  ],
};

const MOCK_BUTTON: MockRegistryItem = {
  name: "button",
  type: "registry:ui",
  description: "A button component",
  category: "Actions",
  dependencies: ["@base-ui/react"],
  devDependencies: [],
  registryDependencies: ["utils"],
  files: [
    {
      path: "ui/button.tsx",
      type: "registry:ui",
      content: "export function Button() {}",
    },
  ],
};

const MOCK_DIALOG: MockRegistryItem = {
  name: "dialog",
  type: "registry:ui",
  description: "A dialog component",
  category: "Overlays",
  dependencies: ["@base-ui/react"],
  devDependencies: [],
  registryDependencies: ["button"],
  files: [
    {
      path: "ui/dialog.tsx",
      type: "registry:ui",
      content: "export function Dialog() {}",
    },
  ],
};

const ALL_ITEMS = [MOCK_UTILS, MOCK_BUTTON, MOCK_DIALOG];

// ---------------------------------------------------------------------------
// Index endpoint tests
// ---------------------------------------------------------------------------

describe("index endpoint", () => {
  let server: MockServer;

  beforeAll(async () => {
    server = createRegistryServer(ALL_ITEMS);
    await server.start();
  });

  afterAll(async () => {
    await server.stop();
  });

  it("serves /r/index.json", async () => {
    const res = await fetch(`${server.url}/r/index.json`);
    expect(res.ok).toBe(true);
    const data = await res.json();
    expect(data).toBeInstanceOf(Array);
    expect(data.length).toBe(ALL_ITEMS.length);
  });

  it("index entries have registryDependencies", async () => {
    const res = await fetch(`${server.url}/r/index.json`);
    const data = await res.json();
    const button = data.find((c: any) => c.name === "button");
    const dialog = data.find((c: any) => c.name === "dialog");
    expect(button.registryDependencies).toEqual(["utils"]);
    expect(dialog.registryDependencies).toEqual(["button"]);
  });

  it("index entries have category and description", async () => {
    const res = await fetch(`${server.url}/r/index.json`);
    const data = await res.json();
    const button = data.find((c: any) => c.name === "button");
    expect(button.category).toBe("Actions");
    expect(button.description).toBe("A button component");
  });

  it("individual component JSON still works", async () => {
    const res = await fetch(`${server.url}/r/button.json`);
    expect(res.ok).toBe(true);
    const data = await res.json();
    expect(data.name).toBe("button");
    expect(data.files).toBeDefined();
  });
});

// ---------------------------------------------------------------------------
// Transitive dep resolution from index
// ---------------------------------------------------------------------------

describe("transitive dep resolution from index", () => {
  it("resolves single-level deps", () => {
    const items = buildIndex(ALL_ITEMS);
    const result = resolveTransitiveDeps(["button"], items);
    expect(result).toContain("button");
    expect(result).toContain("utils");
  });

  it("resolves multi-level transitive deps", () => {
    const items = buildIndex(ALL_ITEMS);
    const result = resolveTransitiveDeps(["dialog"], items);
    expect(result).toContain("dialog");
    expect(result).toContain("button");
    expect(result).toContain("utils");
  });

  it("deduplicates shared deps", () => {
    const items = buildIndex(ALL_ITEMS);
    const result = resolveTransitiveDeps(["button", "dialog"], items);
    // utils and button should appear only once
    expect(result.filter((n) => n === "utils")).toHaveLength(1);
    expect(result.filter((n) => n === "button")).toHaveLength(1);
  });

  it("handles component with no deps", () => {
    const items = buildIndex(ALL_ITEMS);
    const result = resolveTransitiveDeps(["utils"], items);
    expect(result).toEqual(["utils"]);
  });

  it("handles unknown component gracefully", () => {
    const items = buildIndex(ALL_ITEMS);
    const result = resolveTransitiveDeps(["nonexistent"], items);
    // Unknown components are skipped (the individual fetch will handle them)
    expect(result).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// Helpers — inline version of resolveTransitiveDeps for testing
// ---------------------------------------------------------------------------

interface IndexItem {
  name: string;
  registryDependencies?: string[];
}

function buildIndex(items: MockRegistryItem[]): IndexItem[] {
  return items.map((item) => ({
    name: item.name,
    registryDependencies: item.registryDependencies,
  }));
}

function resolveTransitiveDeps(
  names: string[],
  indexItems: IndexItem[],
): string[] {
  const itemMap = new Map(indexItems.map((i) => [i.name, i]));
  const all = new Set<string>();
  const queue = [...names];
  while (queue.length > 0) {
    const name = queue.pop()!;
    if (all.has(name)) continue;
    const entry = itemMap.get(name);
    if (!entry) continue;
    all.add(name);
    for (const dep of entry.registryDependencies ?? []) {
      if (!all.has(dep)) queue.push(dep);
    }
  }
  return [...all];
}
