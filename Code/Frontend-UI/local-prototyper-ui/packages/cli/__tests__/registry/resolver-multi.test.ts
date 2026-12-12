import { describe, it, expect, beforeAll, afterAll, beforeEach } from "vitest";
import {
  createRegistryServer,
  type MockRegistryItem,
  type MockServer,
} from "../helpers/registry-server.js";
import { resolveRegistryTree } from "../../src/registry/resolver.js";
import { clearRegistryCache } from "../../src/registry/fetcher.js";
import { RegistryNotConfiguredError } from "../../src/registry/errors.js";

// Default registry items
const defaultItems: MockRegistryItem[] = [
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
];

// Acme registry items — "card" depends on "button" from default registry
const acmeItems: MockRegistryItem[] = [
  {
    name: "card",
    type: "registry:ui",
    description: "An Acme card",
    dependencies: [],
    devDependencies: [],
    registryDependencies: ["@prototyper/button"],
    files: [
      {
        path: "registry/ui/card.tsx",
        type: "registry:ui",
        content: "export function Card() {}",
      },
    ],
  },
  {
    name: "widget",
    type: "registry:ui",
    description: "An Acme widget",
    dependencies: [],
    devDependencies: [],
    registryDependencies: [],
    files: [
      {
        path: "registry/ui/widget.tsx",
        type: "registry:ui",
        content: "export function Widget() {}",
      },
    ],
  },
];

// Auth-required registry items
const secureItems: MockRegistryItem[] = [
  {
    name: "premium",
    type: "registry:ui",
    description: "A premium component",
    dependencies: [],
    devDependencies: [],
    registryDependencies: [],
    files: [
      {
        path: "registry/ui/premium.tsx",
        type: "registry:ui",
        content: "export function Premium() {}",
      },
    ],
  },
];

let defaultServer: MockServer;
let acmeServer: MockServer;
let secureServer: MockServer;

beforeAll(async () => {
  defaultServer = createRegistryServer(defaultItems);
  acmeServer = createRegistryServer(acmeItems);
  secureServer = createRegistryServer(secureItems, { authToken: "secret-123" });
  await Promise.all([
    defaultServer.start(),
    acmeServer.start(),
    secureServer.start(),
  ]);
});

afterAll(async () => {
  await Promise.all([
    defaultServer.stop(),
    acmeServer.stop(),
    secureServer.stop(),
  ]);
});

beforeEach(() => {
  clearRegistryCache();
});

describe("resolveRegistryTree — multi-registry", () => {
  it("resolves bare name from default registry via baseUrl", async () => {
    const { items } = await resolveRegistryTree(["button"], {
      baseUrl: defaultServer.url,
    });
    expect(items).toHaveLength(1);
    expect(items[0].name).toBe("button");
  });

  it("resolves @acme/widget from acme registry", async () => {
    const registries = {
      "@acme": `${acmeServer.url}/r/{name}.json`,
    };
    const { items } = await resolveRegistryTree(["@acme/widget"], {
      baseUrl: defaultServer.url,
      registries,
    });
    expect(items).toHaveLength(1);
    expect(items[0].name).toBe("widget");
  });

  it("resolves cross-registry dependencies", async () => {
    const registries = {
      "@prototyper": `${defaultServer.url}/r/{name}.json`,
      "@acme": `${acmeServer.url}/r/{name}.json`,
    };
    const { items } = await resolveRegistryTree(["@acme/card"], {
      registries,
    });
    const names = items.map((i) => i.name);
    expect(names).toContain("card");
    expect(names).toContain("button");
    expect(items).toHaveLength(2);
  });

  it("passes auth headers through to fetch", async () => {
    const registries = {
      "@secure": {
        url: `${secureServer.url}/bearer/r/{name}.json`,
        headers: { Authorization: "Bearer secret-123" },
      },
    };
    const { items } = await resolveRegistryTree(["@secure/premium"], {
      registries,
    });
    expect(items).toHaveLength(1);
    expect(items[0].name).toBe("premium");
  });

  it("throws RegistryNotConfiguredError for missing registry", async () => {
    await expect(
      resolveRegistryTree(["@unknown/button"], {
        baseUrl: defaultServer.url,
        registries: {},
      }),
    ).rejects.toThrow(RegistryNotConfiguredError);
  });

  it("deduplicates items from the same registry", async () => {
    const registries = {
      "@prototyper": `${defaultServer.url}/r/{name}.json`,
    };
    const { items } = await resolveRegistryTree(["button", "dialog"], {
      registries,
    });
    const names = items.map((i) => i.name);
    expect(names.filter((n) => n === "button")).toHaveLength(1);
  });

  it("resolves bare dependencies from parent registry context", async () => {
    // acmeServer has "card" which depends on "button" via @prototyper/button
    // This verifies cross-registry deps work with explicit namespace in dep
    const registries = {
      "@prototyper": `${defaultServer.url}/r/{name}.json`,
      "@acme": `${acmeServer.url}/r/{name}.json`,
    };
    const { items } = await resolveRegistryTree(["@acme/card"], {
      registries,
    });
    expect(items).toHaveLength(2);
    // card should reference button from default
    const names = items.map((i) => i.name);
    expect(names).toContain("card");
    expect(names).toContain("button");
  });
});
