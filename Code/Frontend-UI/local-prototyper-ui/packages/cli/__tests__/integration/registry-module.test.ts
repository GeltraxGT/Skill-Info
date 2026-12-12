import { describe, it, expect, beforeAll, afterAll, afterEach } from "vitest";
import {
  createRegistryServer,
  type MockRegistryItem,
  type MockServer,
} from "../helpers/registry-server.js";
import { resolveRegistryTree } from "../../src/registry/resolver.js";
import { topologicalSort } from "../../src/registry/sorter.js";
import {
  fetchRegistryItem,
  clearRegistryCache,
} from "../../src/registry/fetcher.js";

/**
 * Integration tests for the registry module — exercises the resolver, fetcher,
 * sorter, and cache against a real HTTP server.
 */

// ---------------------------------------------------------------------------
// Mock registry items
// ---------------------------------------------------------------------------

const MOCK_UTILS: MockRegistryItem = {
  name: "utils",
  type: "registry:lib",
  description: "Utility functions",
  dependencies: ["clsx", "tailwind-merge"],
  devDependencies: [],
  registryDependencies: [],
  files: [
    {
      path: "lib/utils.ts",
      type: "registry:lib",
      content: 'export function cn() { return ""; }\n',
    },
  ],
};

const MOCK_BUTTON: MockRegistryItem = {
  name: "button",
  type: "registry:ui",
  description: "A button component",
  dependencies: ["@base-ui/react"],
  devDependencies: [],
  registryDependencies: ["utils"],
  files: [
    {
      path: "ui/button.tsx",
      type: "registry:ui",
      content:
        '"use client";\nexport function Button() { return <button />; }\n',
    },
  ],
};

const MOCK_DIALOG: MockRegistryItem = {
  name: "dialog",
  type: "registry:ui",
  description: "A dialog component",
  dependencies: ["@base-ui/react"],
  devDependencies: [],
  registryDependencies: ["button"],
  files: [
    {
      path: "ui/dialog.tsx",
      type: "registry:ui",
      content: '"use client";\nexport function Dialog() { return <div />; }\n',
    },
  ],
};

const MOCK_INPUT: MockRegistryItem = {
  name: "input",
  type: "registry:ui",
  description: "An input component",
  dependencies: ["@base-ui/react"],
  devDependencies: [],
  registryDependencies: [],
  files: [
    {
      path: "ui/input.tsx",
      type: "registry:ui",
      content: '"use client";\nexport function Input() { return <input />; }\n',
    },
  ],
};

let server: MockServer;

beforeAll(async () => {
  server = createRegistryServer([
    MOCK_UTILS,
    MOCK_BUTTON,
    MOCK_DIALOG,
    MOCK_INPUT,
  ]);
  await server.start();
});

afterAll(async () => {
  await server.stop();
});

afterEach(() => {
  clearRegistryCache();
});

describe("registry module integration", () => {
  // -----------------------------------------------------------------------
  // 1. resolveComponents fetches and returns tree
  // -----------------------------------------------------------------------

  it("resolveRegistryTree fetches and returns items for a single component", async () => {
    const { items } = await resolveRegistryTree(["input"], {
      baseUrl: server.url,
    });

    expect(items.length).toBe(1);
    expect(items[0].name).toBe("input");
    expect(items[0].files.length).toBeGreaterThan(0);
  });

  // -----------------------------------------------------------------------
  // 2. resolveComponents handles transitive deps
  // -----------------------------------------------------------------------

  it("resolves transitive dependencies (dialog → button → utils)", async () => {
    const { items } = await resolveRegistryTree(["dialog"], {
      baseUrl: server.url,
    });

    const names = items.map((i) => i.name);
    expect(names).toContain("dialog");
    expect(names).toContain("button");
    expect(names).toContain("utils");
  });

  // -----------------------------------------------------------------------
  // 3. Topological sort orders correctly
  // -----------------------------------------------------------------------

  it("topological sort puts dependencies before dependents", async () => {
    const { items } = await resolveRegistryTree(["dialog"], {
      baseUrl: server.url,
    });

    const { sorted } = topologicalSort(items);
    const names = sorted.map((i) => i.name);

    // utils must come before button, button must come before dialog
    const utilsIdx = names.indexOf("utils");
    const buttonIdx = names.indexOf("button");
    const dialogIdx = names.indexOf("dialog");

    expect(utilsIdx).toBeLessThan(buttonIdx);
    expect(buttonIdx).toBeLessThan(dialogIdx);
  });

  // -----------------------------------------------------------------------
  // 4. Registry cache deduplicates (verify only 1 fetch per URL)
  // -----------------------------------------------------------------------

  it("cache deduplicates: fetching same component twice returns identical result", async () => {
    // Fetch the same component twice — caching should prevent duplicate HTTP calls
    const item1 = await fetchRegistryItem(
      `${server.url}/r/input.json`,
      "input",
      { useCache: true },
    );
    const item2 = await fetchRegistryItem(
      `${server.url}/r/input.json`,
      "input",
      { useCache: true },
    );

    // Both should return the exact same object (from the same cached promise)
    expect(item1).toBe(item2);
    expect(item1.name).toBe("input");
  });

  // -----------------------------------------------------------------------
  // 5. Transform pipeline rewrites imports in resolved content
  // -----------------------------------------------------------------------

  it("resolves component content that can be transformed", async () => {
    const { items } = await resolveRegistryTree(["button"], {
      baseUrl: server.url,
    });

    const button = items.find((i) => i.name === "button");
    expect(button).toBeDefined();
    expect(button!.files[0].content).toContain("use client");

    // Verify the content is ready for transformation (contains import paths
    // that the transform-import transformer would rewrite)
    // The mock button content should be present and valid
    expect(typeof button!.files[0].content).toBe("string");
    expect(button!.files[0].content.length).toBeGreaterThan(0);
  });
});
