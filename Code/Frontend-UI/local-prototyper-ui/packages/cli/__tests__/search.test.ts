import {
  describe,
  it,
  expect,
  beforeAll,
  afterAll,
  beforeEach,
  afterEach,
  vi,
} from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import {
  createRegistryServer,
  type MockRegistryItem,
  type MockServer,
} from "./helpers/registry-server.js";
import { search } from "../src/search.js";

const mockItems: MockRegistryItem[] = [
  {
    name: "button",
    type: "registry:ui",
    description: "A versatile button component",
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
    category: "actions",
  },
  {
    name: "dialog",
    type: "registry:ui",
    description: "A modal dialog overlay",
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
    category: "overlays",
  },
  {
    name: "toggle",
    type: "registry:ui",
    description: "A toggle button for switching states",
    dependencies: ["@base-ui/react"],
    devDependencies: [],
    registryDependencies: [],
    files: [
      {
        path: "registry/ui/toggle.tsx",
        type: "registry:ui",
        content: "export function Toggle() {}",
      },
    ],
    category: "actions",
  },
];

const acmeItems: MockRegistryItem[] = [
  {
    name: "mega-button",
    type: "registry:ui",
    description: "Acme's mega button",
    dependencies: [],
    devDependencies: [],
    registryDependencies: [],
    files: [
      {
        path: "registry/ui/mega-button.tsx",
        type: "registry:ui",
        content: "export function MegaButton() {}",
      },
    ],
    category: "actions",
  },
];

let server: MockServer;
let acmeServer: MockServer;
let tmpDir: string;
let originalCwd: string;

beforeAll(async () => {
  server = createRegistryServer(mockItems);
  acmeServer = createRegistryServer(acmeItems);
  await Promise.all([server.start(), acmeServer.start()]);
});

afterAll(async () => {
  await Promise.all([server.stop(), acmeServer.stop()]);
});

beforeEach(() => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "prototyper-search-test-"));
  originalCwd = process.cwd();
  process.chdir(tmpDir);
  process.exitCode = undefined;
});

afterEach(() => {
  process.chdir(originalCwd);
  fs.rmSync(tmpDir, { recursive: true, force: true });
  process.exitCode = undefined;
});

function writeConfig(registries: Record<string, unknown>): void {
  fs.writeFileSync(
    path.join(tmpDir, "prototyper.json"),
    JSON.stringify(
      {
        aliases: { proto: "@/components/proto" },
        registries,
      },
      null,
      2,
    ),
  );
}

describe("search", () => {
  it("matches by name", async () => {
    writeConfig({ "@prototyper": `${server.url}/r/{name}.json` });
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});

    await search(["button"], { json: true });

    const output = logSpy.mock.calls.map((c) => String(c[0])).join("");
    const result = JSON.parse(output);
    expect(result.results.length).toBeGreaterThan(0);
    expect(result.results[0].name).toBe("button");
    logSpy.mockRestore();
  });

  it("matches by description", async () => {
    writeConfig({ "@prototyper": `${server.url}/r/{name}.json` });
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});

    await search(["modal"], { json: true });

    const output = logSpy.mock.calls.map((c) => String(c[0])).join("");
    const result = JSON.parse(output);
    // "dialog" has "modal" in its description
    expect(
      result.results.some((r: { name: string }) => r.name === "dialog"),
    ).toBe(true);
    logSpy.mockRestore();
  });

  it("outputs JSON format", async () => {
    writeConfig({ "@prototyper": `${server.url}/r/{name}.json` });
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});

    await search(["button"], { json: true });

    const output = logSpy.mock.calls.map((c) => String(c[0])).join("");
    const result = JSON.parse(output);
    expect(result).toHaveProperty("query", "button");
    expect(result).toHaveProperty("results");
    expect(Array.isArray(result.results)).toBe(true);
    for (const r of result.results) {
      expect(r).toHaveProperty("name");
      expect(r).toHaveProperty("description");
      expect(r).toHaveProperty("registry");
      expect(r).toHaveProperty("installed");
    }
    logSpy.mockRestore();
  });

  it("searches a specific registry with @namespace prefix", async () => {
    writeConfig({
      "@prototyper": `${server.url}/r/{name}.json`,
      "@acme": `${acmeServer.url}/r/{name}.json`,
    });
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});

    await search(["@acme", "button"], { json: true });

    const output = logSpy.mock.calls.map((c) => String(c[0])).join("");
    const result = JSON.parse(output);
    // Should find mega-button from acme, not button from default
    expect(
      result.results.every((r: { registry: string }) => r.registry === "@acme"),
    ).toBe(true);
    expect(
      result.results.some((r: { name: string }) => r.name === "mega-button"),
    ).toBe(true);
    logSpy.mockRestore();
  });

  it("searches all registries with --all", async () => {
    writeConfig({
      "@prototyper": `${server.url}/r/{name}.json`,
      "@acme": `${acmeServer.url}/r/{name}.json`,
    });
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});

    await search(["button"], { all: true, json: true });

    const output = logSpy.mock.calls.map((c) => String(c[0])).join("");
    const result = JSON.parse(output);
    // Should find results from both registries
    const registries = new Set(
      result.results.map((r: { registry: string }) => r.registry),
    );
    expect(registries.has("@prototyper")).toBe(true);
    expect(registries.has("@acme")).toBe(true);
    logSpy.mockRestore();
  });

  it("errors when no query is provided", async () => {
    writeConfig({ "@prototyper": `${server.url}/r/{name}.json` });
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});

    await search([], { json: true });

    expect(process.exitCode).toBe(1);
    logSpy.mockRestore();
  });

  it("returns empty results for no matches", async () => {
    writeConfig({ "@prototyper": `${server.url}/r/{name}.json` });
    const logSpy = vi.spyOn(console, "log").mockImplementation(() => {});

    await search(["zzzznonexistent"], { json: true });

    const output = logSpy.mock.calls.map((c) => String(c[0])).join("");
    const result = JSON.parse(output);
    expect(result.results).toHaveLength(0);
    logSpy.mockRestore();
  });
});
