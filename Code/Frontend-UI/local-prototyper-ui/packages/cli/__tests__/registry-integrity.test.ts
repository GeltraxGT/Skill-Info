import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";

/**
 * Registry integrity tests — validates that registry.ts, meta.json,
 * MDX files, and built JSON are all consistent with each other.
 *
 * Uses the registry source file directly (via line-by-line parsing)
 * and the built JSON output in public/r/.
 */

const REPO_ROOT = path.resolve(import.meta.dirname, "../../..");
const DOCS_ROOT = path.join(REPO_ROOT, "apps/docs");
const REGISTRY_PATH = path.join(DOCS_ROOT, "registry/registry.ts");
const META_PATH = path.join(DOCS_ROOT, "content/docs/components/meta.json");
const MDX_DIR = path.join(DOCS_ROOT, "content/docs/components");
const UI_DIR = path.join(DOCS_ROOT, "registry/ui");
const PUBLIC_R_DIR = path.join(DOCS_ROOT, "public/r");

// ---------------------------------------------------------------------------
// Parse registry.ts — extract items by finding name: "..." patterns
// and the surrounding context line-by-line
// ---------------------------------------------------------------------------

interface RegistryItem {
  name: string;
  type: string;
  dependencies: string[];
  registryDependencies: string[];
  category?: string;
}

/**
 * Parse registry.ts by reading it as text and extracting item names,
 * types, dependencies, and registryDependencies using line-by-line matching.
 *
 * This is more robust than trying to match full { ... } blocks which
 * fail when nested objects span multiple lines.
 */
function parseRegistry(): RegistryItem[] {
  const src = fs.readFileSync(REGISTRY_PATH, "utf-8");
  const lines = src.split("\n");
  const items: RegistryItem[] = [];

  let current: Partial<RegistryItem> | null = null;
  let inArray: "dependencies" | "registryDependencies" | null = null;
  let arrayBuffer: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();

    // Start of a new item (opening brace after comma or array start)
    const nameMatch = trimmed.match(/^name:\s*"([^"]+)"/);
    if (nameMatch) {
      if (current?.name) {
        items.push({
          name: current.name,
          type: current.type ?? "",
          dependencies: current.dependencies ?? [],
          registryDependencies: current.registryDependencies ?? [],
          category: current.category,
        });
      }
      current = { name: nameMatch[1] };
      continue;
    }

    if (!current) continue;

    const typeMatch = trimmed.match(/^type:\s*"([^"]+)"/);
    if (typeMatch) {
      current.type = typeMatch[1];
      continue;
    }

    const catMatch = trimmed.match(/^category:\s*"([^"]+)"/);
    if (catMatch) {
      current.category = catMatch[1];
      continue;
    }

    // Single-line array: dependencies: ["a", "b"],
    const singleLineDeps = trimmed.match(
      /^(dependencies|registryDependencies):\s*\[([^\]]*)\]/,
    );
    if (singleLineDeps) {
      const field = singleLineDeps[1] as
        | "dependencies"
        | "registryDependencies";
      const vals = singleLineDeps[2]
        .split(",")
        .map((s) => s.trim().replace(/"/g, ""))
        .filter(Boolean);
      current[field] = vals;
      continue;
    }

    // Multi-line array start
    const multiLineStart = trimmed.match(
      /^(dependencies|registryDependencies):\s*\[$/,
    );
    if (multiLineStart) {
      inArray = multiLineStart[1] as "dependencies" | "registryDependencies";
      arrayBuffer = [];
      continue;
    }

    if (inArray) {
      if (trimmed === "]," || trimmed === "]") {
        current[inArray] = arrayBuffer;
        inArray = null;
        continue;
      }
      const val = trimmed.replace(/[",]/g, "").trim();
      if (val) arrayBuffer.push(val);
    }
  }

  // Push last item
  if (current?.name) {
    items.push({
      name: current.name,
      type: current.type ?? "",
      dependencies: current.dependencies ?? [],
      registryDependencies: current.registryDependencies ?? [],
      category: current.category,
    });
  }

  return items;
}

function parseMetaJson(): { pages: string[] } {
  const raw = JSON.parse(fs.readFileSync(META_PATH, "utf-8"));
  return raw;
}

// ---------------------------------------------------------------------------
// Registry internal consistency
// ---------------------------------------------------------------------------

describe("registry.ts internal consistency", () => {
  const items = parseRegistry();
  const nameSet = new Set(items.map((i) => i.name));

  it("has at least 30 components", () => {
    // We know there are 48+ items in the registry
    expect(items.length).toBeGreaterThanOrEqual(30);
  });

  it("has no duplicate names", () => {
    const names = items.map((i) => i.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it("every registryDependency references a name that exists in the registry", () => {
    const missing: string[] = [];
    for (const item of items) {
      for (const dep of item.registryDependencies) {
        if (!nameSet.has(dep)) {
          missing.push(`${item.name} → ${dep}`);
        }
      }
    }
    expect(missing).toEqual([]);
  });

  it("every UI component has a category", () => {
    const uiItems = items.filter((i) => i.type === "registry:ui");
    const missing = uiItems.filter((i) => !i.category);
    expect(missing.map((i) => i.name)).toEqual([]);
  });

  it("no circular registryDependencies (depth-first check)", () => {
    const graph = new Map<string, string[]>();
    for (const item of items) {
      graph.set(item.name, item.registryDependencies);
    }

    function hasCycle(
      node: string,
      visited: Set<string>,
      stack: Set<string>,
    ): string | null {
      visited.add(node);
      stack.add(node);
      for (const dep of graph.get(node) ?? []) {
        if (stack.has(dep)) return `${node} → ${dep}`;
        if (!visited.has(dep)) {
          const cycle = hasCycle(dep, visited, stack);
          if (cycle) return cycle;
        }
      }
      stack.delete(node);
      return null;
    }

    const visited = new Set<string>();
    const cycles: string[] = [];
    for (const name of graph.keys()) {
      if (!visited.has(name)) {
        const cycle = hasCycle(name, visited, new Set());
        if (cycle) cycles.push(cycle);
      }
    }
    expect(cycles).toEqual([]);
  });

  it("all file names in registry follow kebab-case", () => {
    // Check via the source file names in registry/ui/
    const uiFiles = fs.readdirSync(UI_DIR).filter((f) => f.endsWith(".tsx"));
    const bad: string[] = [];
    for (const file of uiFiles) {
      const basename = file.replace(/\.tsx$/, "");
      if (!/^[a-z][a-z0-9-]*$/.test(basename)) {
        bad.push(file);
      }
    }
    expect(bad).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// Source file existence
// ---------------------------------------------------------------------------

describe("registry source files exist", () => {
  const items = parseRegistry();

  it("every UI component in registry.ts has a .tsx file in registry/ui/", () => {
    const uiFiles = new Set(
      fs
        .readdirSync(UI_DIR)
        .filter((f) => f.endsWith(".tsx"))
        .map((f) => f.replace(/\.tsx$/, "")),
    );
    const uiItems = items.filter((i) => i.type === "registry:ui");
    const missing = uiItems.filter((i) => !uiFiles.has(i.name));
    expect(missing.map((i) => i.name)).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// meta.json ↔ registry.ts consistency
// ---------------------------------------------------------------------------

describe("meta.json consistency with registry.ts", () => {
  const items = parseRegistry();
  const meta = parseMetaJson();

  // Filter out section dividers like "---Actions---"
  const metaPages = meta.pages.filter((p) => !p.startsWith("---"));
  const uiItemNames = items
    .filter((i) => i.type === "registry:ui")
    .map((i) => i.name);

  it("every UI component in registry.ts appears in meta.json", () => {
    const missingFromMeta = uiItemNames.filter(
      (name) => !metaPages.includes(name),
    );
    expect(missingFromMeta).toEqual([]);
  });

  it("every page in meta.json corresponds to a registry UI entry", () => {
    const registryNames = new Set(uiItemNames);
    const missingFromRegistry = metaPages.filter(
      (name) => !registryNames.has(name),
    );
    expect(missingFromRegistry).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// MDX documentation files
// ---------------------------------------------------------------------------

describe("MDX documentation files", () => {
  const meta = parseMetaJson();
  const metaPages = meta.pages.filter((p) => !p.startsWith("---"));

  it("every page in meta.json has a corresponding .mdx file", () => {
    const missing: string[] = [];
    for (const page of metaPages) {
      const mdxPath = path.join(MDX_DIR, `${page}.mdx`);
      if (!fs.existsSync(mdxPath)) {
        missing.push(page);
      }
    }
    expect(missing).toEqual([]);
  });

  it("every .mdx file in the components dir is referenced in meta.json", () => {
    const mdxFiles = fs
      .readdirSync(MDX_DIR)
      .filter((f) => f.endsWith(".mdx"))
      .map((f) => f.replace(/\.mdx$/, ""));

    const metaSet = new Set(metaPages);
    const orphaned = mdxFiles.filter((f) => !metaSet.has(f));
    expect(orphaned).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// Built registry JSON files (public/r/)
// ---------------------------------------------------------------------------

describe("built registry JSON files", () => {
  // Skip if public/r/ doesn't exist (CI may not have run registry:build)
  const hasBuiltRegistry = fs.existsSync(PUBLIC_R_DIR);

  it.skipIf(!hasBuiltRegistry)(
    "index.json exists and is valid JSON array",
    () => {
      const indexPath = path.join(PUBLIC_R_DIR, "index.json");
      expect(fs.existsSync(indexPath)).toBe(true);
      const data = JSON.parse(fs.readFileSync(indexPath, "utf-8"));
      expect(Array.isArray(data)).toBe(true);
      expect(data.length).toBeGreaterThan(0);
    },
  );

  it.skipIf(!hasBuiltRegistry)(
    "every registry item has a corresponding .json file in public/r/",
    () => {
      const items = parseRegistry();
      const missing: string[] = [];
      for (const item of items) {
        if (item.type === "registry:example") continue;
        const jsonPath = path.join(PUBLIC_R_DIR, `${item.name}.json`);
        if (!fs.existsSync(jsonPath)) {
          missing.push(item.name);
        }
      }
      expect(missing).toEqual([]);
    },
  );

  it.skipIf(!hasBuiltRegistry)("every built JSON file is valid JSON", () => {
    const files = fs
      .readdirSync(PUBLIC_R_DIR)
      .filter((f) => f.endsWith(".json"));
    const invalid: string[] = [];
    for (const file of files) {
      try {
        JSON.parse(fs.readFileSync(path.join(PUBLIC_R_DIR, file), "utf-8"));
      } catch {
        invalid.push(file);
      }
    }
    expect(invalid).toEqual([]);
  });

  it.skipIf(!hasBuiltRegistry)(
    "every built JSON has required fields (name, type, files)",
    () => {
      const items = parseRegistry();
      const errors: string[] = [];
      for (const item of items) {
        if (item.type === "registry:example") continue;
        const jsonPath = path.join(PUBLIC_R_DIR, `${item.name}.json`);
        if (!fs.existsSync(jsonPath)) continue;

        const data = JSON.parse(fs.readFileSync(jsonPath, "utf-8"));
        if (!data.name) errors.push(`${item.name}: missing name`);
        if (!data.type) errors.push(`${item.name}: missing type`);
        if (!Array.isArray(data.files) || data.files.length === 0)
          errors.push(`${item.name}: missing or empty files`);
      }
      expect(errors).toEqual([]);
    },
  );

  it.skipIf(!hasBuiltRegistry)(
    "index.json items do not contain file contents (no data leak)",
    () => {
      const indexPath = path.join(PUBLIC_R_DIR, "index.json");
      const data = JSON.parse(fs.readFileSync(indexPath, "utf-8"));
      for (const item of data) {
        expect(item.files).toBeUndefined();
      }
    },
  );
});
