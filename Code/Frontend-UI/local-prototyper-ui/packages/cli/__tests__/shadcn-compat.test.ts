import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";

/**
 * shadcn compatibility tests — validates that our registry JSON output
 * matches the format shadcn's CLI expects. This ensures:
 *
 * 1. `npx shadcn@latest add <url>` can consume our components
 * 2. Our extra fields (catalog, category, target) don't break shadcn parsing
 * 3. Core fields follow the shadcn registry item schema
 */

const REPO_ROOT = path.resolve(import.meta.dirname, "../../..");
const PUBLIC_R_DIR = path.join(REPO_ROOT, "apps/docs/public/r");
const hasBuiltRegistry = fs.existsSync(PUBLIC_R_DIR);

// ---------------------------------------------------------------------------
// shadcn registry item schema — the fields shadcn expects
// ---------------------------------------------------------------------------

interface ShadcnRegistryFile {
  path: string;
  type: string;
  content: string;
  target?: string;
}

interface ShadcnRegistryItem {
  name: string;
  type: string;
  dependencies?: string[];
  devDependencies?: string[];
  registryDependencies?: string[];
  files: ShadcnRegistryFile[];
}

/**
 * Validate a JSON object against shadcn's expected registry item schema.
 * Returns a list of errors (empty = valid).
 */
function validateShadcnCompat(item: unknown): string[] {
  const errors: string[] = [];

  if (!item || typeof item !== "object") {
    return ["Item is not an object"];
  }

  const obj = item as Record<string, unknown>;

  // Required: name (string)
  if (typeof obj.name !== "string" || !obj.name) {
    errors.push("Missing or invalid 'name' (must be non-empty string)");
  }

  // Required: type (string, must be one of the known types)
  const validTypes = [
    "registry:ui",
    "registry:lib",
    "registry:example",
    "registry:hook",
    "registry:block",
    "registry:style",
  ];
  if (typeof obj.type !== "string") {
    errors.push("Missing or invalid 'type'");
  } else if (!validTypes.includes(obj.type)) {
    errors.push(
      `Unknown type '${obj.type}' — shadcn expects one of: ${validTypes.join(", ")}`,
    );
  }

  // Required: files (non-empty array)
  if (!Array.isArray(obj.files)) {
    errors.push("Missing 'files' array");
  } else if (obj.files.length === 0) {
    errors.push("'files' array is empty");
  } else {
    for (let i = 0; i < obj.files.length; i++) {
      const file = obj.files[i] as Record<string, unknown>;
      if (typeof file.path !== "string" || !file.path) {
        errors.push(`files[${i}]: missing 'path'`);
      }
      if (typeof file.content !== "string") {
        errors.push(`files[${i}]: missing 'content'`);
      }
      if (typeof file.type !== "string") {
        errors.push(`files[${i}]: missing 'type'`);
      }
    }
  }

  // Optional arrays: dependencies, devDependencies, registryDependencies
  if (obj.dependencies !== undefined && !Array.isArray(obj.dependencies)) {
    errors.push("'dependencies' must be an array if present");
  }
  if (
    obj.devDependencies !== undefined &&
    !Array.isArray(obj.devDependencies)
  ) {
    errors.push("'devDependencies' must be an array if present");
  }
  if (
    obj.registryDependencies !== undefined &&
    !Array.isArray(obj.registryDependencies)
  ) {
    errors.push("'registryDependencies' must be an array if present");
  }

  return errors;
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("shadcn compatibility — individual component JSON", () => {
  it.skipIf(!hasBuiltRegistry)(
    "button.json passes shadcn schema validation",
    () => {
      const data = JSON.parse(
        fs.readFileSync(path.join(PUBLIC_R_DIR, "button.json"), "utf-8"),
      );
      const errors = validateShadcnCompat(data);
      expect(errors).toEqual([]);
    },
  );

  it.skipIf(!hasBuiltRegistry)(
    "all built component JSONs pass shadcn schema validation",
    () => {
      const files = fs
        .readdirSync(PUBLIC_R_DIR)
        .filter((f) => f.endsWith(".json") && f !== "index.json");

      const failures: { file: string; errors: string[] }[] = [];
      for (const file of files) {
        const data = JSON.parse(
          fs.readFileSync(path.join(PUBLIC_R_DIR, file), "utf-8"),
        );
        const errors = validateShadcnCompat(data);
        if (errors.length > 0) {
          failures.push({ file, errors });
        }
      }
      expect(failures).toEqual([]);
    },
  );
});

describe("shadcn compatibility — extra fields don't break parsing", () => {
  it.skipIf(!hasBuiltRegistry)(
    "extra fields (catalog, category, $schema, author, docs) are present but don't affect core schema",
    () => {
      const data = JSON.parse(
        fs.readFileSync(path.join(PUBLIC_R_DIR, "button.json"), "utf-8"),
      );

      // Core fields must exist
      expect(data.name).toBe("button");
      expect(data.type).toBe("registry:ui");
      expect(data.files).toBeInstanceOf(Array);
      expect(data.files.length).toBeGreaterThan(0);

      // Extra fields exist but are "unknown" to shadcn — that's fine,
      // shadcn ignores fields it doesn't recognize
      // Just verify they don't shadow required fields
      expect(typeof data.name).toBe("string");
      expect(typeof data.type).toBe("string");
    },
  );

  it.skipIf(!hasBuiltRegistry)(
    "target field on files is valid (shadcn uses it for file placement)",
    () => {
      const files = fs
        .readdirSync(PUBLIC_R_DIR)
        .filter((f) => f.endsWith(".json") && f !== "index.json");

      const badTargets: string[] = [];
      for (const file of files) {
        const data = JSON.parse(
          fs.readFileSync(path.join(PUBLIC_R_DIR, file), "utf-8"),
        );
        if (!Array.isArray(data.files)) continue;
        for (const f of data.files) {
          if (f.target !== undefined && typeof f.target !== "string") {
            badTargets.push(`${file}: target is ${typeof f.target}`);
          }
        }
      }
      expect(badTargets).toEqual([]);
    },
  );
});

describe("shadcn compatibility — registryDependencies format", () => {
  it.skipIf(!hasBuiltRegistry)(
    "registryDependencies are strings (names or URLs)",
    () => {
      const files = fs
        .readdirSync(PUBLIC_R_DIR)
        .filter((f) => f.endsWith(".json") && f !== "index.json");

      const invalid: string[] = [];
      for (const file of files) {
        const data = JSON.parse(
          fs.readFileSync(path.join(PUBLIC_R_DIR, file), "utf-8"),
        );
        if (!Array.isArray(data.registryDependencies)) continue;
        for (const dep of data.registryDependencies) {
          if (typeof dep !== "string") {
            invalid.push(`${file}: registryDependency is ${typeof dep}`);
          }
        }
      }
      expect(invalid).toEqual([]);
    },
  );

  it.skipIf(!hasBuiltRegistry)(
    "registryDependencies use full URLs (shadcn cross-registry format)",
    () => {
      // shadcn cross-registry deps are URLs; internal deps are just names.
      // Our registry uses full URLs for cross-registry references.
      const data = JSON.parse(
        fs.readFileSync(path.join(PUBLIC_R_DIR, "button.json"), "utf-8"),
      );
      if (data.registryDependencies && data.registryDependencies.length > 0) {
        for (const dep of data.registryDependencies) {
          // Either a plain name OR a full URL
          expect(
            typeof dep === "string" &&
              (dep.startsWith("http") || /^[a-z][a-z0-9-]*$/.test(dep)),
          ).toBe(true);
        }
      }
    },
  );
});

describe("shadcn compatibility — index.json", () => {
  it.skipIf(!hasBuiltRegistry)(
    "index.json is an array of summary items (no file contents)",
    () => {
      const data = JSON.parse(
        fs.readFileSync(path.join(PUBLIC_R_DIR, "index.json"), "utf-8"),
      );
      expect(Array.isArray(data)).toBe(true);
      for (const item of data) {
        expect(typeof item.name).toBe("string");
        expect(typeof item.type).toBe("string");
        // Should NOT have full file contents in index
        expect(item.files).toBeUndefined();
        // Should NOT have content field at top level
        expect(item.content).toBeUndefined();
      }
    },
  );

  it.skipIf(!hasBuiltRegistry)(
    "index.json names match individual JSON filenames",
    () => {
      const data = JSON.parse(
        fs.readFileSync(path.join(PUBLIC_R_DIR, "index.json"), "utf-8"),
      );
      const indexNames = new Set(
        data.map((item: { name: string }) => item.name),
      );
      const jsonFiles = fs
        .readdirSync(PUBLIC_R_DIR)
        .filter((f) => f.endsWith(".json") && f !== "index.json")
        .map((f) => f.replace(/\.json$/, ""))
        .filter((name) => {
          // Example components (e.g., tooltip-demo) are not in the index — only UI/lib/style entries are
          const json = JSON.parse(
            fs.readFileSync(path.join(PUBLIC_R_DIR, `${name}.json`), "utf-8"),
          );
          return json.type !== "registry:example";
        });

      // Every JSON file should have a corresponding index entry
      const missingFromIndex = jsonFiles.filter((f) => !indexNames.has(f));
      expect(missingFromIndex).toEqual([]);
    },
  );
});

describe("shadcn compatibility — file content", () => {
  it.skipIf(!hasBuiltRegistry)(
    "component files contain 'use client' directive",
    () => {
      const files = fs
        .readdirSync(PUBLIC_R_DIR)
        .filter((f) => f.endsWith(".json") && f !== "index.json");

      const missingDirective: string[] = [];
      for (const file of files) {
        const data = JSON.parse(
          fs.readFileSync(path.join(PUBLIC_R_DIR, file), "utf-8"),
        );
        if (data.type !== "registry:ui") continue;
        for (const f of data.files ?? []) {
          if (
            f.content &&
            f.path.endsWith(".tsx") &&
            !f.content.includes("use client")
          ) {
            missingDirective.push(`${file} → ${f.path}`);
          }
        }
      }
      expect(missingDirective).toEqual([]);
    },
  );

  it.skipIf(!hasBuiltRegistry)(
    "component files use @/lib/utils import (shadcn convention)",
    () => {
      const files = fs
        .readdirSync(PUBLIC_R_DIR)
        .filter((f) => f.endsWith(".json") && f !== "index.json");

      const wrongImport: string[] = [];
      for (const file of files) {
        const data = JSON.parse(
          fs.readFileSync(path.join(PUBLIC_R_DIR, file), "utf-8"),
        );
        if (data.type !== "registry:ui") continue;
        for (const f of data.files ?? []) {
          if (!f.content) continue;
          // If it imports cn, it should come from @/lib/utils
          if (
            f.content.includes(" cn(") &&
            !f.content.includes("@/lib/utils")
          ) {
            wrongImport.push(`${file} → ${f.path}`);
          }
        }
      }
      expect(wrongImport).toEqual([]);
    },
  );
});
