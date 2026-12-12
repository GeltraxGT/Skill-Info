import { describe, it, expect } from "vitest";

/**
 * Inspect command tests — verify the parsing logic for component analysis.
 * We test the regex parsers directly rather than the full CLI flow.
 */

// Import the source to test parsing functions.
// Since parseCvaVariants etc. aren't exported, we duplicate the core logic here
// to test in isolation (same approach as doctor.test.ts).

/** Parse CVA variant names and their options from component source. */
function parseCvaVariants(source: string): Record<string, string[]> {
  const variants: Record<string, string[]> = {};
  const cvaMatch = source.match(/cva\s*\(\s*\[?[\s\S]*?\]?\s*,\s*\{/);
  if (!cvaMatch) return variants;

  const variantsStart = source.indexOf("variants:", cvaMatch.index!);
  if (variantsStart === -1) return variants;

  let depth = 0;
  let started = false;
  let blockStart = 0;
  for (let i = variantsStart; i < source.length; i++) {
    if (source[i] === "{") {
      if (!started) {
        started = true;
        blockStart = i + 1;
      }
      depth++;
    } else if (source[i] === "}") {
      depth--;
      if (started && depth === 0) {
        const block = source.slice(blockStart, i);
        const variantGroupRe = /(\w[\w-]*)\s*:\s*\{/g;
        let groupMatch;
        while ((groupMatch = variantGroupRe.exec(block)) !== null) {
          const groupName = groupMatch[1];
          let groupDepth = 1;
          let j = groupMatch.index! + groupMatch[0].length;
          const groupBlockStart = j;
          while (j < block.length && groupDepth > 0) {
            if (block[j] === "{") groupDepth++;
            else if (block[j] === "}") groupDepth--;
            j++;
          }
          const groupBlock = block.slice(groupBlockStart, j - 1);
          const keys: string[] = [];
          const keyRe = /(?:^|,)\s*"?([\w-]+)"?\s*:/gm;
          let keyMatch;
          while ((keyMatch = keyRe.exec(groupBlock)) !== null) {
            keys.push(keyMatch[1]);
          }
          if (keys.length > 0) {
            variants[groupName] = keys;
          }
        }
        break;
      }
    }
  }
  return variants;
}

/** Find CSS custom property references in source. */
function parseTokenDependencies(source: string): string[] {
  const tokens = new Set<string>();
  const varRe = /var\(--([a-z][\w-]*)\)/g;
  let match;
  while ((match = varRe.exec(source)) !== null) {
    tokens.add(`--${match[1]}`);
  }
  return [...tokens].sort();
}

/** Find @base-ui/react imports. */
function parseBaseUiPrimitive(source: string): string | null {
  const importRe = /@base-ui\/react\/(\w[\w-]*)/g;
  const primitives: string[] = [];
  let match;
  while ((match = importRe.exec(source)) !== null) {
    primitives.push(match[1]);
  }
  if (primitives.length === 0) return null;
  return primitives
    .map((p) =>
      p
        .split("-")
        .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
        .join(""),
    )
    .join(", ");
}

/** Find export statements in source. */
function parseExports(source: string): string[] {
  const exports: string[] = [];
  const namedRe = /export\s*\{([^}]+)\}/g;
  let match;
  while ((match = namedRe.exec(source)) !== null) {
    const names = match[1].split(",").map((s) =>
      s
        .trim()
        .split(/\s+as\s+/)
        .pop()!
        .trim(),
    );
    exports.push(...names.filter(Boolean));
  }
  const directRe = /export\s+(?:function|const|let|type|interface)\s+(\w+)/g;
  while ((match = directRe.exec(source)) !== null) {
    exports.push(match[1]);
  }
  return [...new Set(exports)];
}

// ---- Button source (simplified for testing) ----
const BUTTON_SOURCE = `"use client"

import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/utils"

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center",
    "focus-visible:focus-ring",
  ],
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive-hover",
        outline: "border border-border bg-background",
        secondary: "bg-secondary text-secondary-foreground",
        ghost: "hover:bg-accent",
        "primary-soft": "bg-primary-soft",
        "destructive-soft": "bg-destructive-soft",
        success: "bg-success text-success-foreground",
        warning: "bg-warning text-warning-foreground",
        link: "underline-offset-4",
      },
      size: {
        default: "h-9 px-4",
        xs: "h-6 px-2",
        sm: "h-8 px-3",
        lg: "h-10 px-8",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Button, buttonVariants }
export type ButtonProps = React.ComponentProps<typeof Button>
`;

const NO_CVA_SOURCE = `"use client"

import { Separator as SeparatorPrimitive } from "@base-ui/react/separator"
import { cn } from "../lib/utils"

function Separator({ className, ...props }: SeparatorPrimitive.Props) {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      className={cn("bg-border", className)}
      {...props}
    />
  )
}

export { Separator }
`;

describe("inspect: parseCvaVariants", () => {
  it("extracts variant names and options from button source", () => {
    const variants = parseCvaVariants(BUTTON_SOURCE);

    expect(variants).toHaveProperty("variant");
    expect(variants).toHaveProperty("size");

    expect(variants.variant).toContain("default");
    expect(variants.variant).toContain("destructive");
    expect(variants.variant).toContain("outline");
    expect(variants.variant).toContain("secondary");
    expect(variants.variant).toContain("ghost");
    expect(variants.variant).toContain("primary-soft");
    expect(variants.variant).toContain("destructive-soft");
    expect(variants.variant).toContain("success");
    expect(variants.variant).toContain("warning");
    expect(variants.variant).toContain("link");
    expect(variants.variant).toHaveLength(10);

    expect(variants.size).toContain("default");
    expect(variants.size).toContain("xs");
    expect(variants.size).toContain("sm");
    expect(variants.size).toContain("lg");
    expect(variants.size).toContain("icon");
    expect(variants.size).toHaveLength(5);
  });

  it("returns empty object for source without CVA", () => {
    const variants = parseCvaVariants(NO_CVA_SOURCE);
    expect(Object.keys(variants)).toHaveLength(0);
  });

  it("returns empty object for empty source", () => {
    const variants = parseCvaVariants("");
    expect(Object.keys(variants)).toHaveLength(0);
  });
});

describe("inspect: parseTokenDependencies", () => {
  it("finds CSS custom property references", () => {
    const source = `
      className="bg-primary text-foreground"
      style={{ color: var(--primary), border: var(--radius) }}
    `;
    const tokens = parseTokenDependencies(source);
    expect(tokens).toContain("--primary");
    expect(tokens).toContain("--radius");
  });

  it("returns empty array for source without tokens", () => {
    const tokens = parseTokenDependencies('const x = "hello";');
    expect(tokens).toHaveLength(0);
  });

  it("deduplicates token references", () => {
    const source = "var(--primary) var(--primary) var(--radius)";
    const tokens = parseTokenDependencies(source);
    expect(tokens).toEqual(["--primary", "--radius"]);
  });
});

describe("inspect: parseBaseUiPrimitive", () => {
  it("finds Button primitive from button source", () => {
    const primitive = parseBaseUiPrimitive(BUTTON_SOURCE);
    expect(primitive).toBe("Button");
  });

  it("finds Separator primitive", () => {
    const primitive = parseBaseUiPrimitive(NO_CVA_SOURCE);
    expect(primitive).toBe("Separator");
  });

  it("returns null for source without base-ui imports", () => {
    const primitive = parseBaseUiPrimitive('import React from "react";');
    expect(primitive).toBeNull();
  });

  it("handles multiple base-ui imports", () => {
    const source = `
      import { Dialog } from "@base-ui/react/dialog"
      import { Button } from "@base-ui/react/button"
    `;
    const primitive = parseBaseUiPrimitive(source);
    expect(primitive).toBe("Dialog, Button");
  });
});

describe("inspect: parseExports", () => {
  it("finds named exports from button source", () => {
    const exports = parseExports(BUTTON_SOURCE);
    expect(exports).toContain("Button");
    expect(exports).toContain("buttonVariants");
    expect(exports).toContain("ButtonProps");
  });

  it("finds direct exports from separator source", () => {
    const exports = parseExports(NO_CVA_SOURCE);
    expect(exports).toContain("Separator");
  });

  it("returns empty array for source without exports", () => {
    const exports = parseExports("const x = 1;");
    expect(exports).toHaveLength(0);
  });
});
