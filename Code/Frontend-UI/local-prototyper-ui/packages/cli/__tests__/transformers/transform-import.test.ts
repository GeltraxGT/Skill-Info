import { describe, expect, it } from "vitest";
import { transform } from "../../src/transformers/index.js";
import { transformImport } from "../../src/transformers/transform-import.js";
import type { ProjectConfig } from "../../src/config.js";
import { parseConfig } from "../../src/config-schema.js";

function makeConfig(overrides?: {
  proto?: string;
  utils?: string;
  lib?: string;
}): ProjectConfig {
  const raw = parseConfig({
    aliases: {
      proto: overrides?.proto ?? "@/components/proto",
      utils: overrides?.utils ?? "@/lib/utils",
      lib: overrides?.lib ?? "@/lib",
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

describe("transform-import", () => {
  it("rewrites @/registry/ui/button → @/components/proto/button", async () => {
    const input = `import { Button } from "@/registry/ui/button";\n`;
    const result = await transform(input, "button.tsx", makeConfig(), [
      transformImport,
    ]);
    expect(result).toContain(
      'import { Button } from "@/components/proto/button"',
    );
  });

  it("rewrites @/registry/lib/utils → @/lib/utils", async () => {
    const input = `import { cn } from "@/registry/lib/utils";\n`;
    const result = await transform(input, "card.tsx", makeConfig(), [
      transformImport,
    ]);
    expect(result).toContain('import { cn } from "@/lib/utils"');
  });

  it("rewrites @/registry/lib/other → @/lib/other", async () => {
    const input = `import { something } from "@/registry/lib/other";\n`;
    const result = await transform(input, "x.tsx", makeConfig(), [
      transformImport,
    ]);
    expect(result).toContain('import { something } from "@/lib/other"');
  });

  it("leaves non-registry imports unchanged", async () => {
    const input = `import React from "react";\nimport { clsx } from "clsx";\n`;
    const result = await transform(input, "x.tsx", makeConfig(), [
      transformImport,
    ]);
    expect(result).toContain('import React from "react"');
    expect(result).toContain('import { clsx } from "clsx"');
  });

  it("handles multiple imports in one file", async () => {
    const input = [
      'import { Button } from "@/registry/ui/button";',
      'import { cn } from "@/registry/lib/utils";',
      'import React from "react";',
      "",
    ].join("\n");
    const result = await transform(input, "page.tsx", makeConfig(), [
      transformImport,
    ]);
    expect(result).toContain(
      'import { Button } from "@/components/proto/button"',
    );
    expect(result).toContain('import { cn } from "@/lib/utils"');
    expect(result).toContain('import React from "react"');
  });

  it("handles import type statements", async () => {
    const input = `import type { ButtonProps } from "@/registry/ui/button";\n`;
    const result = await transform(input, "types.ts", makeConfig(), [
      transformImport,
    ]);
    expect(result).toContain(
      'import type { ButtonProps } from "@/components/proto/button"',
    );
  });

  it("uses custom aliases from config", async () => {
    const config = makeConfig({
      proto: "@/ui",
      utils: "@/helpers/utils",
      lib: "@/helpers",
    });
    const input = [
      'import { Button } from "@/registry/ui/button";',
      'import { cn } from "@/registry/lib/utils";',
      "",
    ].join("\n");
    const result = await transform(input, "page.tsx", config, [
      transformImport,
    ]);
    expect(result).toContain('import { Button } from "@/ui/button"');
    expect(result).toContain('import { cn } from "@/helpers/utils"');
  });
});
