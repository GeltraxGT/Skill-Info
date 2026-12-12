import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";

const PUBLIC_R = path.resolve(__dirname, "../public/r");

// Only run these tests if the registry has been built
const registryBuilt = fs.existsSync(PUBLIC_R);

describe.skipIf(!registryBuilt)("registry integrity", () => {
  it("index.json exists and is valid JSON", () => {
    const indexPath = path.join(PUBLIC_R, "index.json");
    expect(fs.existsSync(indexPath)).toBe(true);
    const data = JSON.parse(fs.readFileSync(indexPath, "utf-8"));
    expect(Array.isArray(data)).toBe(true);
  });

  it("all index items have required fields", () => {
    const data = JSON.parse(
      fs.readFileSync(path.join(PUBLIC_R, "index.json"), "utf-8"),
    );
    for (const item of data) {
      expect(item).toHaveProperty("name");
      expect(item).toHaveProperty("type");
      expect(typeof item.name).toBe("string");
      expect(typeof item.type).toBe("string");
    }
  });

  it("all index items have valid type", () => {
    const data = JSON.parse(
      fs.readFileSync(path.join(PUBLIC_R, "index.json"), "utf-8"),
    );
    const validTypes = [
      "registry:ui",
      "registry:lib",
      "registry:example",
      "registry:style",
    ];
    for (const item of data) {
      expect(validTypes).toContain(item.type);
    }
  });

  it("every component JSON in public/r is valid", () => {
    const files = fs
      .readdirSync(PUBLIC_R)
      .filter((f) => f.endsWith(".json") && f !== "index.json");

    expect(files.length).toBeGreaterThan(0);

    for (const file of files) {
      const filePath = path.join(PUBLIC_R, file);
      const content = fs.readFileSync(filePath, "utf-8");
      let parsed: any;
      expect(() => {
        parsed = JSON.parse(content);
      }).not.toThrow();

      expect(parsed).toHaveProperty("name");
      expect(parsed).toHaveProperty("type");
      expect(parsed).toHaveProperty("files");
      expect(Array.isArray(parsed.files)).toBe(true);
    }
  });

  it("component JSONs have non-empty file content", () => {
    const files = fs
      .readdirSync(PUBLIC_R)
      .filter((f) => f.endsWith(".json") && f !== "index.json");

    for (const file of files) {
      const parsed = JSON.parse(
        fs.readFileSync(path.join(PUBLIC_R, file), "utf-8"),
      );
      for (const f of parsed.files) {
        expect(f.content).toBeDefined();
        expect(typeof f.content).toBe("string");
        // Content should not be empty (indicates a read failure)
        if (parsed.type === "registry:ui") {
          expect(f.content.length).toBeGreaterThan(0);
        }
      }
    }
  });

  it("no circular registryDependencies", () => {
    const indexPath = path.join(PUBLIC_R, "index.json");
    const data: Array<{ name: string; registryDependencies: string[] }> =
      JSON.parse(fs.readFileSync(indexPath, "utf-8"));

    // Build adjacency list
    const deps = new Map<string, string[]>();
    for (const item of data) {
      const regDeps = (item.registryDependencies || []).map((d: string) => {
        // Strip URL to get bare name
        const match = d.match(/\/r\/([^.]+)\.json$/);
        return match ? match[1] : d;
      });
      deps.set(item.name, regDeps);
    }

    // DFS cycle detection
    function hasCycle(
      node: string,
      visited: Set<string>,
      stack: Set<string>,
    ): boolean {
      visited.add(node);
      stack.add(node);
      for (const dep of deps.get(node) || []) {
        if (stack.has(dep)) return true;
        if (!visited.has(dep) && hasCycle(dep, visited, stack)) return true;
      }
      stack.delete(node);
      return false;
    }

    const visited = new Set<string>();
    for (const name of deps.keys()) {
      if (!visited.has(name)) {
        expect(hasCycle(name, visited, new Set())).toBe(false);
      }
    }
  });

  it("all registryDependencies reference existing components", () => {
    const data: Array<{
      name: string;
      registryDependencies: string[];
    }> = JSON.parse(
      fs.readFileSync(path.join(PUBLIC_R, "index.json"), "utf-8"),
    );

    const allNames = new Set(data.map((d) => d.name));

    for (const item of data) {
      for (const dep of item.registryDependencies || []) {
        // Extract name from URL or bare string
        const match = dep.match(/\/r\/([^.]+)\.json$/);
        const depName = match ? match[1] : dep;
        // Allow external URLs
        if (!dep.startsWith("http") || dep.includes("prototyper-ui.com")) {
          expect(
            allNames.has(depName),
            `${item.name} depends on unknown "${depName}"`,
          ).toBe(true);
        }
      }
    }
  });
});
