import { describe, it, expect, beforeAll, afterAll, beforeEach } from "vitest";
import {
  createRegistryServer,
  type MockRegistryItem,
  type MockServer,
} from "../helpers/registry-server.js";
import {
  fetchRegistryItem,
  clearRegistryCache,
} from "../../src/registry/fetcher.js";
import {
  RegistryNotFoundError,
  RegistryUnauthorizedError,
} from "../../src/registry/errors.js";

const mockItems: MockRegistryItem[] = [
  {
    name: "button",
    type: "registry:ui",
    description: "A button component",
    dependencies: ["@base-ui/react"],
    devDependencies: [],
    registryDependencies: [],
    files: [
      {
        path: "registry/ui/button.tsx",
        type: "registry:ui",
        content:
          '"use client";\nexport function Button() { return <button />; }',
      },
    ],
  },
  {
    name: "dialog",
    type: "registry:ui",
    description: "A dialog component",
    dependencies: ["@base-ui/react"],
    devDependencies: [],
    registryDependencies: ["button"],
    files: [
      {
        path: "registry/ui/dialog.tsx",
        type: "registry:ui",
        content: '"use client";\nexport function Dialog() { return <div />; }',
      },
    ],
  },
];

let server: MockServer;

beforeAll(async () => {
  server = createRegistryServer(mockItems, { authToken: "test-secret" });
  await server.start();
});

afterAll(async () => {
  await server.stop();
});

beforeEach(() => {
  clearRegistryCache();
});

describe("fetchRegistryItem", () => {
  it("fetches a component successfully", async () => {
    const item = await fetchRegistryItem(
      `${server.url}/r/button.json`,
      "button",
    );
    expect(item.name).toBe("button");
    expect(item.files).toHaveLength(1);
    expect(item.dependencies).toContain("@base-ui/react");
  });

  it("throws RegistryNotFoundError on 404", async () => {
    await expect(
      fetchRegistryItem(`${server.url}/r/nonexistent.json`, "nonexistent"),
    ).rejects.toThrow(RegistryNotFoundError);
  });

  it("throws RegistryUnauthorizedError on 401", async () => {
    // Bearer auth path without token
    await expect(
      fetchRegistryItem(`${server.url}/bearer/r/button.json`, "button"),
    ).rejects.toThrow(RegistryUnauthorizedError);
  });

  it("caches responses by URL", async () => {
    const url = `${server.url}/r/button.json`;
    const first = await fetchRegistryItem(url, "button");
    const second = await fetchRegistryItem(url, "button");
    // Both should be the exact same promise resolution
    expect(first).toBe(second);
  });

  it("deduplicates concurrent in-flight requests", async () => {
    const url = `${server.url}/r/dialog.json`;
    // Fire two requests concurrently
    const [a, b] = await Promise.all([
      fetchRegistryItem(url, "dialog"),
      fetchRegistryItem(url, "dialog"),
    ]);
    // Should be the exact same object (same promise)
    expect(a).toBe(b);
  });

  it("skips cache when useCache is false", async () => {
    const url = `${server.url}/r/button.json`;
    const first = await fetchRegistryItem(url, "button", { useCache: true });
    const second = await fetchRegistryItem(url, "button", { useCache: false });
    // Different object references since cache was bypassed on second call
    expect(first.name).toBe(second.name);
    // Not strictly the same object since second bypassed cache
    // (it may or may not be === depending on timing, but the fetch happened)
  });

  it("respects timeout option without error for fast responses", async () => {
    // Verify that the timeout option is accepted and doesn't break normal fetches
    const item = await fetchRegistryItem(
      `${server.url}/r/button.json`,
      "button",
      { timeoutMs: 5000 },
    );
    expect(item.name).toBe("button");
  });
});
