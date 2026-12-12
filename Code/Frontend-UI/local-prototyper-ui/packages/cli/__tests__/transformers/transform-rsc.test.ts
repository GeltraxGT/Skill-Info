import { describe, expect, it } from "vitest";
import { transform } from "../../src/transformers/index.js";
import { transformRsc } from "../../src/transformers/transform-rsc.js";
import type { ProjectConfig } from "../../src/config.js";
import { parseConfig } from "../../src/config-schema.js";

function makeConfig(): ProjectConfig {
  const raw = parseConfig({});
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

describe("transform-rsc", () => {
  it('removes "use client" directive (double quotes)', async () => {
    const input = '"use client"\n\nimport React from "react";\n';
    const result = await transform(input, "button.tsx", makeConfig(), [
      transformRsc,
    ]);
    expect(result).not.toContain("use client");
    expect(result).toContain('import React from "react"');
  });

  it("removes 'use client' directive (single quotes)", async () => {
    const input = "'use client'\n\nimport React from \"react\";\n";
    const result = await transform(input, "button.tsx", makeConfig(), [
      transformRsc,
    ]);
    expect(result).not.toContain("use client");
    expect(result).toContain('import React from "react"');
  });

  it('removes "use client"; with semicolon', async () => {
    const input = '"use client";\n\nimport React from "react";\n';
    const result = await transform(input, "button.tsx", makeConfig(), [
      transformRsc,
    ]);
    expect(result).not.toContain("use client");
    expect(result).toContain('import React from "react"');
  });

  it("handles files without use client (no-op)", async () => {
    const input = 'import React from "react";\n\nexport function Foo() {}\n';
    const result = await transform(input, "server.tsx", makeConfig(), [
      transformRsc,
    ]);
    expect(result).toContain('import React from "react"');
    expect(result).toContain("export function Foo()");
  });

  it("only removes the first use client directive", async () => {
    const input = '"use client"\n\nconst x = "use client";\n';
    const result = await transform(input, "x.tsx", makeConfig(), [
      transformRsc,
    ]);
    // The directive at top should be removed, but the string assignment stays
    expect(result).toContain('const x = "use client"');
  });
});
