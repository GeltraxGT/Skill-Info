import { describe, it, expect, beforeAll, afterAll, beforeEach } from "vitest";
import {
  createRegistryServer,
  type MockRegistryItem,
  type MockServer,
} from "../helpers/registry-server.js";
import { resolveRegistryTree } from "../../src/registry/resolver.js";
import { clearRegistryCache } from "../../src/registry/fetcher.js";
import { RegistryNotFoundError } from "../../src/registry/errors.js";

const mockItems: MockRegistryItem[] = [
  {
    name: "button",
    type: "registry:ui",
    description: "A button",
    dependencies: ["@base-ui/react"],
    devDependencies: [],
    registryDependencies: [],
    files: [
      {
        path: "registry/ui/button.tsx",
        type: "registry:ui",
        content: "export function Button() {}",
      },
    ],
  },
  {
    name: "dialog",
    type: "registry:ui",
    description: "A dialog",
    dependencies: ["@base-ui/react"],
    devDependencies: [],
    registryDependencies: ["button"],
    files: [
      {
        path: "registry/ui/dialog.tsx",
        type: "registry:ui",
        content: "export function Dialog() {}",
      },
    ],
  },
  {
    name: "alert-dialog",
    type: "registry:ui",
    description: "An alert dialog",
    dependencies: ["@base-ui/react"],
    devDependencies: [],
    registryDependencies: ["dialog"],
    files: [
      {
        path: "registry/ui/alert-dialog.tsx",
        type: "registry:ui",
        content: "export function AlertDialog() {}",
      },
    ],
  },
  {
    name: "cycle-a",
    type: "registry:ui",
    description: "Cycle test A",
    dependencies: [],
    devDependencies: [],
    registryDependencies: ["cycle-b"],
    files: [
      {
        path: "registry/ui/cycle-a.tsx",
        type: "registry:ui",
        content: "export function CycleA() {}",
      },
    ],
  },
  {
    name: "cycle-b",
    type: "registry:ui",
    description: "Cycle test B",
    dependencies: [],
    devDependencies: [],
    registryDependencies: ["cycle-a"],
    files: [
      {
        path: "registry/ui/cycle-b.tsx",
        type: "registry:ui",
        content: "export function CycleB() {}",
      },
    ],
  },
];

let server: MockServer;

beforeAll(async () => {
  server = createRegistryServer(mockItems);
  await server.start();
});

afterAll(async () => {
  await server.stop();
});

beforeEach(() => {
  clearRegistryCache();
});

describe("resolveRegistryTree", () => {
  it("resolves a single component with no deps", async () => {
    const { items } = await resolveRegistryTree(["button"], {
      baseUrl: server.url,
    });
    expect(items).toHaveLength(1);
    expect(items[0].name).toBe("button");
  });

  it("resolves transitive dependencies", async () => {
    const { items } = await resolveRegistryTree(["alert-dialog"], {
      baseUrl: server.url,
    });
    const names = items.map((i) => i.name);
    expect(names).toContain("alert-dialog");
    expect(names).toContain("dialog");
    expect(names).toContain("button");
    expect(items).toHaveLength(3);
  });

  it("resolves direct dependency", async () => {
    const { items } = await resolveRegistryTree(["dialog"], {
      baseUrl: server.url,
    });
    const names = items.map((i) => i.name);
    expect(names).toContain("dialog");
    expect(names).toContain("button");
    expect(items).toHaveLength(2);
  });

  it("deduplicates when multiple names share deps", async () => {
    const { items } = await resolveRegistryTree(["dialog", "alert-dialog"], {
      baseUrl: server.url,
    });
    const names = items.map((i) => i.name);
    // button should appear only once
    expect(names.filter((n) => n === "button")).toHaveLength(1);
    expect(items).toHaveLength(3);
  });

  it("handles cyclic registryDependencies via visited set", async () => {
    const { items } = await resolveRegistryTree(["cycle-a"], {
      baseUrl: server.url,
    });
    const names = items.map((i) => i.name);
    expect(names).toContain("cycle-a");
    expect(names).toContain("cycle-b");
    // Should not infinite loop — just 2 items
    expect(items).toHaveLength(2);
  });

  it("resolves URLs directly", async () => {
    const { items } = await resolveRegistryTree(
      [`${server.url}/r/button.json`],
      { baseUrl: server.url },
    );
    expect(items).toHaveLength(1);
    expect(items[0].name).toBe("button");
  });

  it("throws RegistryNotFoundError for unknown components", async () => {
    await expect(
      resolveRegistryTree(["nonexistent"], { baseUrl: server.url }),
    ).rejects.toThrow(RegistryNotFoundError);
  });
});
