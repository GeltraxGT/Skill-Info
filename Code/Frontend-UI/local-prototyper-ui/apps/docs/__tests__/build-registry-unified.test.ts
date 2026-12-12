import { describe, it, expect, beforeAll } from "vitest";
import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import { registry } from "../registry/registry";

const ROOT = path.resolve(__dirname, "..");
const PUBLIC_R = path.join(ROOT, "public/r");
const REGISTRY_PATH = path.join(ROOT, "registry");

// Run the unified build once before all tests
beforeAll(() => {
  execSync("node --import tsx ./scripts/build-registry-unified.ts", {
    cwd: ROOT,
    stdio: "pipe",
    timeout: 30000,
  });
}, 60000);

// ---------------------------------------------------------------------------
// index.json tests
// ---------------------------------------------------------------------------

describe("index.json", () => {
  let index: Array<Record<string, unknown>>;

  beforeAll(() => {
    const raw = fs.readFileSync(path.join(PUBLIC_R, "index.json"), "utf8");
    index = JSON.parse(raw);
  });

  it("is a non-empty array", () => {
    expect(Array.isArray(index)).toBe(true);
    expect(index.length).toBeGreaterThan(0);
  });

  it("contains all UI components from registry", () => {
    const uiNames = registry
      .filter((i) => i.type === "registry:ui")
      .map((i) => i.name)
      .sort();
    const indexUiNames = index
      .filter((i) => i.type === "registry:ui")
      .map((i) => i.name)
      .sort();
    expect(indexUiNames).toEqual(uiNames);
  });

  it("contains lib and style entries", () => {
    const types = new Set(index.map((i) => i.type));
    expect(types.has("registry:lib")).toBe(true);
    expect(types.has("registry:style")).toBe(true);
  });

  it("does NOT contain example entries", () => {
    const types = new Set(index.map((i) => i.type));
    expect(types.has("registry:example")).toBe(false);
  });

  it("has NO file content in any entry", () => {
    for (const item of index) {
      expect(item).not.toHaveProperty("files");
      expect(item).not.toHaveProperty("content");
    }
  });

  it("is sorted alphabetically by name", () => {
    const names = index.map((i) => i.name as string);
    const sorted = [...names].sort();
    expect(names).toEqual(sorted);
  });

  it("each entry has required fields", () => {
    for (const item of index) {
      expect(item).toHaveProperty("name");
      expect(item).toHaveProperty("type");
      expect(item).toHaveProperty("description");
      expect(item).toHaveProperty("dependencies");
      expect(item).toHaveProperty("registryDependencies");
    }
  });

  it("UI entries have examples array", () => {
    const uiItems = index.filter((i) => i.type === "registry:ui");
    for (const item of uiItems) {
      expect(item).toHaveProperty("examples");
      expect(Array.isArray(item.examples)).toBe(true);
    }
  });

  it("button has populated examples array", () => {
    const button = index.find((i) => i.name === "button");
    expect(button).toBeDefined();
    expect((button!.examples as string[]).length).toBeGreaterThan(0);
    expect(button!.examples).toContain("button-demo");
  });
});

// ---------------------------------------------------------------------------
// Individual JSON tests
// ---------------------------------------------------------------------------

describe("individual JSON files", () => {
  it("button.json has file content", () => {
    const raw = fs.readFileSync(path.join(PUBLIC_R, "button.json"), "utf8");
    const data = JSON.parse(raw);
    expect(data.files).toBeDefined();
    expect(data.files.length).toBeGreaterThan(0);
    expect(data.files[0].content).toBeDefined();
    expect(data.files[0].content.length).toBeGreaterThan(0);
  });

  it("UI artifacts contain copy-paste source, not package re-exports", () => {
    const raw = fs.readFileSync(path.join(PUBLIC_R, "button.json"), "utf8");
    const data = JSON.parse(raw);
    const uiFile = data.files.find((file: any) => file.type === "registry:ui");

    expect(uiFile?.content).toContain("function Button");
    expect(uiFile?.content).not.toContain("@prototyperco/ui");
  });

  it("button.json includes catalog when .catalog.ts exists", () => {
    const catalogPath = path.join(REGISTRY_PATH, "ui", "button.catalog.ts");
    if (!fs.existsSync(catalogPath)) return;

    const raw = fs.readFileSync(path.join(PUBLIC_R, "button.json"), "utf8");
    const data = JSON.parse(raw);
    expect(data.catalog).toBeDefined();
    expect(data.catalog.props).toBeDefined();
    expect(data.catalog.events).toBeDefined();
    expect(data.catalog.example).toBeDefined();
  });

  it("individual JSONs have required schema fields", () => {
    const raw = fs.readFileSync(path.join(PUBLIC_R, "button.json"), "utf8");
    const data = JSON.parse(raw);
    expect(data.$schema).toBeDefined();
    expect(data.name).toBe("button");
    expect(data.type).toBe("registry:ui");
    expect(data.author).toBeDefined();
    expect(data.dependencies).toBeDefined();
    expect(data.registryDependencies).toBeDefined();
  });

  it("registryDependencies are full URLs", () => {
    const raw = fs.readFileSync(path.join(PUBLIC_R, "button.json"), "utf8");
    const data = JSON.parse(raw);
    for (const dep of data.registryDependencies) {
      expect(dep).toMatch(/^https?:\/\//);
    }
  });

  it("every registry item has a corresponding JSON file", () => {
    for (const item of registry) {
      const jsonPath = path.join(PUBLIC_R, `${item.name}.json`);
      expect(fs.existsSync(jsonPath)).toBe(true);
    }
  });
});

// ---------------------------------------------------------------------------
// Import path rewriting
// ---------------------------------------------------------------------------

describe("import path rewriting", () => {
  it("rewrites @/registry/ui/ to @/components/proto/ in file content", () => {
    // Find a component that imports from @/registry/ui/ in its source
    const raw = fs.readFileSync(path.join(PUBLIC_R, "button.json"), "utf8");
    const data = JSON.parse(raw);
    for (const file of data.files) {
      expect(file.content).not.toMatch(/@\/registry\/ui\//);
    }
  });

  it("rewrites @/registry/lib/ to @/lib/ in file content", () => {
    const raw = fs.readFileSync(path.join(PUBLIC_R, "button.json"), "utf8");
    const data = JSON.parse(raw);
    for (const file of data.files) {
      expect(file.content).not.toMatch(/@\/registry\/lib\//);
    }
  });

  it("UI files get target components/proto/", () => {
    const raw = fs.readFileSync(path.join(PUBLIC_R, "button.json"), "utf8");
    const data = JSON.parse(raw);
    const uiFile = data.files.find((f: any) => f.path.startsWith("ui/"));
    if (uiFile) {
      expect(uiFile.target).toMatch(/^components\/proto\//);
    }
  });
});

// ---------------------------------------------------------------------------
// __registry__.tsx
// ---------------------------------------------------------------------------

describe("__registry__.tsx", () => {
  it("is generated and contains example imports", () => {
    const content = fs.readFileSync(
      path.join(REGISTRY_PATH, "__registry__.tsx"),
      "utf8",
    );
    expect(content).toContain(
      "autogenerated by scripts/build-registry-unified.ts",
    );
    expect(content).toContain("React.lazy");
    expect(content).toContain("button-demo");
  });
});

// ---------------------------------------------------------------------------
// Determinism
// ---------------------------------------------------------------------------

describe("determinism", () => {
  it("produces identical output when run twice", () => {
    // Read all outputs from first run
    const indexBefore = fs.readFileSync(
      path.join(PUBLIC_R, "index.json"),
      "utf8",
    );
    const buttonBefore = fs.readFileSync(
      path.join(PUBLIC_R, "button.json"),
      "utf8",
    );
    const registryBefore = fs.readFileSync(
      path.join(REGISTRY_PATH, "__registry__.tsx"),
      "utf8",
    );

    // Run again
    execSync("node --import tsx ./scripts/build-registry-unified.ts", {
      cwd: ROOT,
      stdio: "pipe",
      timeout: 30000,
    });

    // Compare
    const indexAfter = fs.readFileSync(
      path.join(PUBLIC_R, "index.json"),
      "utf8",
    );
    const buttonAfter = fs.readFileSync(
      path.join(PUBLIC_R, "button.json"),
      "utf8",
    );
    const registryAfter = fs.readFileSync(
      path.join(REGISTRY_PATH, "__registry__.tsx"),
      "utf8",
    );

    expect(indexAfter).toBe(indexBefore);
    expect(buttonAfter).toBe(buttonBefore);
    expect(registryAfter).toBe(registryBefore);
  }, 60000);
});
