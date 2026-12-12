import { describe, it, expect } from "vitest";

// ---------------------------------------------------------------------------
// isBareReExport — test the regex pattern
// ---------------------------------------------------------------------------

const RE_EXPORT_PATTERN =
  /^(\s*export\s+\{[^}]*\}\s+from\s+["']@prototyperco\/ui(?:\/(?:components|lib)\/[^"']+)?["']\s*;?\s*)+$/;

function isBareReExport(content: string): boolean {
  const filtered = content
    .split("\n")
    .filter((l) => {
      const trimmed = l.trim();
      return (
        trimmed.length > 0 &&
        !trimmed.startsWith("//") &&
        trimmed !== '"use client";' &&
        trimmed !== '"use client"' &&
        trimmed !== "'use client';" &&
        trimmed !== "'use client'"
      );
    })
    .join(" ");
  return filtered.length > 0 && RE_EXPORT_PATTERN.test(filtered);
}

describe("isBareReExport", () => {
  it("detects single-line re-export", () => {
    expect(isBareReExport('export { Button } from "@prototyperco/ui"')).toBe(
      true,
    );
  });

  it("detects re-export with semicolon", () => {
    expect(isBareReExport('export { Button } from "@prototyperco/ui";')).toBe(
      true,
    );
  });

  it("detects multi-export re-export", () => {
    expect(
      isBareReExport(
        'export { Button, buttonVariants } from "@prototyperco/ui"',
      ),
    ).toBe(true);
  });

  it("detects component subpath re-export", () => {
    expect(
      isBareReExport(
        'export { Button, buttonVariants } from "@prototyperco/ui/components/button"',
      ),
    ).toBe(true);
  });

  it("detects lib subpath re-export", () => {
    expect(
      isBareReExport('export { cn } from "@prototyperco/ui/lib/utils"'),
    ).toBe(true);
  });

  it("detects multi-line re-export", () => {
    const content = `export { Button, buttonVariants } from "@prototyperco/ui"
export { cn } from "@prototyperco/ui"`;
    expect(isBareReExport(content)).toBe(true);
  });

  it("ignores comments", () => {
    const content = `// Re-export from ui package
export { Button } from "@prototyperco/ui"`;
    expect(isBareReExport(content)).toBe(true);
  });

  it("ignores use client directives", () => {
    const content = `"use client";

export { Button, buttonVariants } from "@prototyperco/ui/components/button";`;
    expect(isBareReExport(content)).toBe(true);
  });

  it("rejects files with actual code", () => {
    const content = `"use client"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
function Button() { return <ButtonPrimitive /> }
export { Button }`;
    expect(isBareReExport(content)).toBe(false);
  });

  it("rejects files importing from other packages", () => {
    expect(isBareReExport('export { Button } from "@base-ui/react"')).toBe(
      false,
    );
  });

  it("rejects empty content", () => {
    expect(isBareReExport("")).toBe(false);
  });

  it("rejects comment-only files", () => {
    expect(isBareReExport("// just a comment\n// another")).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// resolveSourceFromPackage — test path transformation
// ---------------------------------------------------------------------------

describe("resolveSourceFromPackage path logic", () => {
  function transformImports(source: string): string {
    // ../lib/utils → @/registry/lib/utils
    source = source.replace(
      /from\s+["']\.\.\/lib\/([^"']+)["']/g,
      'from "@/registry/lib/$1"',
    );
    // ./button → @/registry/ui/button
    source = source.replace(
      /from\s+["']\.\/([^"']+)["']/g,
      'from "@/registry/ui/$1"',
    );
    return source;
  }

  it("transforms ../lib/ imports to @/registry/lib/", () => {
    const input = 'import { cn } from "../lib/utils"';
    expect(transformImports(input)).toBe(
      'import { cn } from "@/registry/lib/utils"',
    );
  });

  it("transforms ./ imports to @/registry/ui/", () => {
    const input = 'import { Button } from "./button"';
    expect(transformImports(input)).toBe(
      'import { Button } from "@/registry/ui/button"',
    );
  });

  it("handles multiple imports", () => {
    const input = `import { cn } from "../lib/utils"
import { Button } from "./button"`;
    const result = transformImports(input);
    expect(result).toContain("@/registry/lib/utils");
    expect(result).toContain("@/registry/ui/button");
  });

  it("handles single-quoted imports", () => {
    const input = "import { cn } from '../lib/utils'";
    expect(transformImports(input)).toBe(
      'import { cn } from "@/registry/lib/utils"',
    );
  });

  it("leaves absolute imports unchanged", () => {
    const input = 'import { cva } from "class-variance-authority"';
    expect(transformImports(input)).toBe(input);
  });
});

// ---------------------------------------------------------------------------
// Registry path rewriting for distribution
// ---------------------------------------------------------------------------

describe("distribution path rewriting", () => {
  function rewriteForDistribution(content: string): string {
    return content.replace(
      /from\s+["']@\/registry\/(ui|lib)\//g,
      'from "@/components/$1/',
    );
  }

  it("rewrites @/registry/ui/ to @/components/ui/", () => {
    const input = 'import { cn } from "@/registry/ui/button"';
    expect(rewriteForDistribution(input)).toBe(
      'import { cn } from "@/components/ui/button"',
    );
  });

  it("rewrites @/registry/lib/ to @/components/lib/", () => {
    const input = 'import { cn } from "@/registry/lib/utils"';
    expect(rewriteForDistribution(input)).toBe(
      'import { cn } from "@/components/lib/utils"',
    );
  });

  it("leaves other imports unchanged", () => {
    const input = 'import { cva } from "class-variance-authority"';
    expect(rewriteForDistribution(input)).toBe(input);
  });
});

// ---------------------------------------------------------------------------
// Registry dependency URL transformation
// ---------------------------------------------------------------------------

describe("registry dependency URL transformation", () => {
  const REGISTRY_URL = "https://prototyper-ui.com/r";

  function transformDeps(deps: string[]): string[] {
    return deps.map((dep) =>
      dep.startsWith("http") ? dep : `${REGISTRY_URL}/${dep}.json`,
    );
  }

  it("converts bare name to full URL", () => {
    expect(transformDeps(["button"])).toEqual([
      "https://prototyper-ui.com/r/button.json",
    ]);
  });

  it("leaves URLs unchanged", () => {
    const url = "https://example.com/custom.json";
    expect(transformDeps([url])).toEqual([url]);
  });

  it("handles multiple deps", () => {
    const result = transformDeps(["button", "input"]);
    expect(result).toHaveLength(2);
    expect(result[0]).toContain("button.json");
    expect(result[1]).toContain("input.json");
  });

  it("handles empty array", () => {
    expect(transformDeps([])).toEqual([]);
  });
});
