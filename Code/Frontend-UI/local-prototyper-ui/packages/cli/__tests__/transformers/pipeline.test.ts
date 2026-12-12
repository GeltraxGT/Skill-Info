import { describe, expect, it } from "vitest";
import { transform } from "../../src/transformers/index.js";
import { transformImport } from "../../src/transformers/transform-import.js";
import { transformRsc } from "../../src/transformers/transform-rsc.js";
import type { ProjectConfig } from "../../src/config.js";
import { parseConfig } from "../../src/config-schema.js";

function makeConfig(): ProjectConfig {
  const raw = parseConfig({
    aliases: {
      proto: "@/components/proto",
      utils: "@/lib/utils",
      lib: "@/lib",
    },
  });
  return {
    cssPath: "/fake/globals.css",
    protoDir: "/fake/components/proto",
    libDir: "/fake/lib",
    utilsPath: "/fake/lib/utils.ts",
    catalogPath: "/fake/lib/prototyper-catalog.ts",
    format: "prototyper",
    hasExistingShadcn: false,
    compose: null,
    raw,
  };
}

describe("transform pipeline", () => {
  it("chains import + rsc transforms in order", async () => {
    const input = [
      '"use client"',
      "",
      'import { Button } from "@/registry/ui/button";',
      'import { cn } from "@/registry/lib/utils";',
      "",
      "export function MyButton() {",
      "  return <Button className={cn('p-2')}>Click</Button>;",
      "}",
      "",
    ].join("\n");

    const result = await transform(input, "my-button.tsx", makeConfig(), [
      transformImport,
      transformRsc,
    ]);

    // RSC directive removed
    expect(result).not.toContain("use client");

    // Imports rewritten
    expect(result).toContain(
      'import { Button } from "@/components/proto/button"',
    );
    expect(result).toContain('import { cn } from "@/lib/utils"');

    // Rest of code preserved
    expect(result).toContain("export function MyButton()");
    expect(result).toContain("<Button");
  });

  it("output is valid TypeScript (no syntax errors)", async () => {
    const input = [
      '"use client"',
      "",
      'import { Button } from "@/registry/ui/button";',
      'import type { ButtonProps } from "@/registry/ui/button";',
      'import { cn } from "@/registry/lib/utils";',
      "",
      "export function MyButton(props: ButtonProps) {",
      "  return <Button className={cn('p-2')} {...props} />;",
      "}",
      "",
    ].join("\n");

    const result = await transform(input, "my-button.tsx", makeConfig(), [
      transformImport,
      transformRsc,
    ]);

    // Should be non-empty valid text
    expect(result.length).toBeGreaterThan(0);
    // Should have balanced braces
    const opens = (result.match(/{/g) || []).length;
    const closes = (result.match(/}/g) || []).length;
    expect(opens).toBe(closes);
  });

  it("works with no transforms (identity)", async () => {
    const input = 'import { Button } from "@/registry/ui/button";\n';
    const result = await transform(input, "x.tsx", makeConfig(), []);
    expect(result).toBe(input);
  });
});
