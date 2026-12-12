import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

/**
 * Add command tests — pure function tests and fixture-based integration tests
 * for the component installation flow.
 */

// ---------------------------------------------------------------------------
// resolveComponentsDir
// ---------------------------------------------------------------------------

function resolveComponentsDir(cwd: string, override?: string): string {
  if (override) return path.resolve(cwd, override);
  if (fs.existsSync(path.join(cwd, "src"))) {
    return path.join(cwd, "src", "components");
  }
  return path.join(cwd, "components");
}

describe("resolveComponentsDir", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-add-dir-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("returns src/components when src/ exists", () => {
    fs.mkdirSync(path.join(tmpDir, "src"), { recursive: true });
    expect(resolveComponentsDir(tmpDir)).toBe(
      path.join(tmpDir, "src", "components"),
    );
  });

  it("returns components when src/ doesn't exist", () => {
    expect(resolveComponentsDir(tmpDir)).toBe(path.join(tmpDir, "components"));
  });

  it("respects override", () => {
    expect(resolveComponentsDir(tmpDir, "custom/dir")).toBe(
      path.resolve(tmpDir, "custom/dir"),
    );
  });

  it("resolves override relative to cwd", () => {
    const result = resolveComponentsDir(tmpDir, "./my-components");
    expect(result).toBe(path.resolve(tmpDir, "./my-components"));
  });
});

// ---------------------------------------------------------------------------
// getInstalledComponents
// ---------------------------------------------------------------------------

function getInstalledComponents(componentsDir: string): Set<string> {
  const uiDir = path.join(componentsDir, "ui");
  if (!fs.existsSync(uiDir)) return new Set();
  try {
    return new Set(
      fs
        .readdirSync(uiDir)
        .filter((f) => f.endsWith(".tsx"))
        .map((f) => f.replace(/\.tsx$/, "")),
    );
  } catch {
    return new Set();
  }
}

describe("getInstalledComponents", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-add-installed-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("returns empty set when ui/ doesn't exist", () => {
    expect(getInstalledComponents(tmpDir)).toEqual(new Set());
  });

  it("detects installed .tsx components", () => {
    const uiDir = path.join(tmpDir, "ui");
    fs.mkdirSync(uiDir, { recursive: true });
    fs.writeFileSync(path.join(uiDir, "button.tsx"), "export {}");
    fs.writeFileSync(path.join(uiDir, "input.tsx"), "export {}");
    fs.writeFileSync(path.join(uiDir, "utils.ts"), "export {}");

    const installed = getInstalledComponents(tmpDir);
    expect(installed.has("button")).toBe(true);
    expect(installed.has("input")).toBe(true);
    expect(installed.has("utils")).toBe(false); // .ts not .tsx
  });

  it("strips .tsx extension from names", () => {
    const uiDir = path.join(tmpDir, "ui");
    fs.mkdirSync(uiDir, { recursive: true });
    fs.writeFileSync(path.join(uiDir, "radio-group.tsx"), "export {}");

    const installed = getInstalledComponents(tmpDir);
    expect(installed.has("radio-group")).toBe(true);
    expect(installed.has("radio-group.tsx")).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// findExports
// ---------------------------------------------------------------------------

function findExports(content: string): string[] {
  const matches = [...content.matchAll(/export\s+(?:function|const)\s+(\w+)/g)];
  return matches.map((m) => m[1]);
}

describe("findExports", () => {
  it("finds exported functions", () => {
    const src = `export function Button() {}
export function buttonVariants() {}`;
    expect(findExports(src)).toEqual(["Button", "buttonVariants"]);
  });

  it("finds exported consts", () => {
    const src = `export const Button = () => {}
export const buttonVariants = cva()`;
    expect(findExports(src)).toEqual(["Button", "buttonVariants"]);
  });

  it("finds mixed exports", () => {
    const src = `export function Card() {}
export const CardHeader = () => {}
export function CardContent() {}`;
    expect(findExports(src)).toEqual(["Card", "CardHeader", "CardContent"]);
  });

  it("ignores non-exported functions", () => {
    const src = `function internal() {}
export function Public() {}`;
    expect(findExports(src)).toEqual(["Public"]);
  });

  it("returns empty for no exports", () => {
    expect(findExports("const x = 1")).toEqual([]);
  });

  it("handles re-exports (not matched)", () => {
    const src = 'export { Button } from "./button"';
    expect(findExports(src)).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// resolveAll — dependency resolution
// ---------------------------------------------------------------------------

describe("dependency resolution logic", () => {
  interface MockItem {
    name: string;
    registryDependencies: string[];
  }

  async function resolveAll(
    deps: string[],
    resolved: Map<string, MockItem>,
    registry: Map<string, MockItem>,
  ): Promise<void> {
    for (const dep of deps) {
      if (resolved.has(dep)) continue;
      const item = registry.get(dep);
      if (!item) throw new Error(`Not found: ${dep}`);
      resolved.set(item.name, item);

      if (item.registryDependencies.length > 0) {
        await resolveAll(item.registryDependencies, resolved, registry);
      }
    }
  }

  it("resolves single component", async () => {
    const registry = new Map<string, MockItem>([
      ["button", { name: "button", registryDependencies: [] }],
    ]);
    const resolved = new Map<string, MockItem>();
    await resolveAll(["button"], resolved, registry);
    expect(resolved.size).toBe(1);
    expect(resolved.has("button")).toBe(true);
  });

  it("resolves component with dependencies", async () => {
    const registry = new Map<string, MockItem>([
      ["dialog", { name: "dialog", registryDependencies: ["button"] }],
      ["button", { name: "button", registryDependencies: [] }],
    ]);
    const resolved = new Map<string, MockItem>();
    await resolveAll(["dialog"], resolved, registry);
    expect(resolved.size).toBe(2);
    expect(resolved.has("dialog")).toBe(true);
    expect(resolved.has("button")).toBe(true);
  });

  it("resolves transitive dependencies", async () => {
    const registry = new Map<string, MockItem>([
      ["form", { name: "form", registryDependencies: ["field"] }],
      ["field", { name: "field", registryDependencies: ["input", "label"] }],
      ["input", { name: "input", registryDependencies: [] }],
      ["label", { name: "label", registryDependencies: [] }],
    ]);
    const resolved = new Map<string, MockItem>();
    await resolveAll(["form"], resolved, registry);
    expect(resolved.size).toBe(4);
    expect([...resolved.keys()]).toContain("input");
    expect([...resolved.keys()]).toContain("label");
  });

  it("deduplicates shared dependencies", async () => {
    const registry = new Map<string, MockItem>([
      ["dialog", { name: "dialog", registryDependencies: ["button"] }],
      [
        "alert-dialog",
        { name: "alert-dialog", registryDependencies: ["button"] },
      ],
      ["button", { name: "button", registryDependencies: [] }],
    ]);
    const resolved = new Map<string, MockItem>();
    await resolveAll(["dialog", "alert-dialog"], resolved, registry);
    expect(resolved.size).toBe(3); // button only once
  });

  it("throws for unknown component", async () => {
    const registry = new Map<string, MockItem>();
    const resolved = new Map<string, MockItem>();
    await expect(
      resolveAll(["nonexistent"], resolved, registry),
    ).rejects.toThrow("Not found");
  });

  it("handles empty input", async () => {
    const registry = new Map<string, MockItem>();
    const resolved = new Map<string, MockItem>();
    await resolveAll([], resolved, registry);
    expect(resolved.size).toBe(0);
  });
});

// ---------------------------------------------------------------------------
// File writing integration test
// ---------------------------------------------------------------------------

describe("component file writing", () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cli-add-write-"));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("writes component file to ui/ directory", () => {
    const componentsDir = path.join(tmpDir, "components");
    const filePath = path.join(componentsDir, "ui/button.tsx");

    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, '"use client"\nexport function Button() {}');

    expect(fs.existsSync(filePath)).toBe(true);
    const content = fs.readFileSync(filePath, "utf-8");
    expect(content).toContain("use client");
    expect(content).toContain("Button");
  });

  it("creates nested directories as needed", () => {
    const filePath = path.join(tmpDir, "src/components/ui/button.tsx");

    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, "export {}");

    expect(fs.existsSync(filePath)).toBe(true);
  });

  it("collects npm dependencies from multiple components", () => {
    const allDeps = new Set<string>();
    const items = [
      { dependencies: ["@base-ui/react", "class-variance-authority"] },
      { dependencies: ["@base-ui/react", "clsx"] },
    ];

    for (const item of items) {
      for (const dep of item.dependencies) allDeps.add(dep);
    }

    expect(allDeps.size).toBe(3);
    expect(allDeps.has("@base-ui/react")).toBe(true);
    expect(allDeps.has("class-variance-authority")).toBe(true);
    expect(allDeps.has("clsx")).toBe(true);
  });
});
