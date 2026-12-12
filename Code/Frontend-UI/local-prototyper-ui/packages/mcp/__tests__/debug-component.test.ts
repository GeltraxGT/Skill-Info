import { describe, it, expect } from "vitest";

/**
 * debug_component tool tests — verify parsing logic for diagnostics.
 * We test the core parsing functions used by the debug tool.
 */

/** Parse CVA variants from component source code. */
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

/** Extract CSS custom property references from source. */
function extractTokenRefs(source: string): string[] {
  const tokens = new Set<string>();
  const varRe = /var\(--([a-z][\w-]*)\)/g;
  let match;
  while ((match = varRe.exec(source)) !== null) {
    tokens.add(`--${match[1]}`);
  }
  return [...tokens].sort();
}

/** Parse token values from token CSS. */
function parseTokenValues(
  css: string,
  tokenNames: string[],
): Record<string, { light: string; dark: string }> {
  const result: Record<string, { light: string; dark: string }> = {};

  const rootMatch = css.match(/:root\s*\{([\s\S]*?)\n\}/);
  const darkMatch = css.match(/\.dark\s*\{([\s\S]*?)\n\}/);

  function extractValue(block: string, name: string): string | null {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`${escaped}\\s*:\\s*(.+?)\\s*;`, "m");
    const match = block.match(re);
    return match ? match[1].trim() : null;
  }

  for (const name of tokenNames) {
    const lightVal = extractValue(rootMatch?.[1] ?? "", name);
    const darkVal = extractValue(darkMatch?.[1] ?? "", name);
    if (lightVal || darkVal) {
      result[name] = { light: lightVal ?? "", dark: darkVal ?? "" };
    }
  }

  return result;
}

const BUTTON_SOURCE = `"use client"

import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../lib/utils"

const buttonVariants = cva(
  ["inline-flex items-center justify-center"],
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        destructive: "bg-destructive",
        outline: "border bg-background",
      },
      size: {
        default: "h-9 px-4",
        sm: "h-8 px-3",
      },
    },
  }
)

function Button({ className, variant, size, ...props }) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      style={{ borderRadius: var(--radius) }}
      {...props}
    />
  )
}

export { Button, buttonVariants }
`;

const TOKENS_CSS = `
:root {
  --primary: 44% 0.017 286;
  --primary-foreground: 100% 0 0;
  --radius: 0.5rem;
  --destructive: 63.68% 0.208 25.3;
}

.dark {
  --primary: 55% 0.016 286;
  --primary-foreground: 100% 0 0;
  --destructive: 58% 0.16 25.7;
}
`;

describe("debug_component: parseCvaVariants", () => {
  it("parses button variants correctly", () => {
    const variants = parseCvaVariants(BUTTON_SOURCE);
    expect(variants.variant).toEqual(["default", "destructive", "outline"]);
    expect(variants.size).toEqual(["default", "sm"]);
  });
});

describe("debug_component: extractTokenRefs", () => {
  it("finds var(--token) references", () => {
    const tokens = extractTokenRefs(BUTTON_SOURCE);
    expect(tokens).toContain("--radius");
  });

  it("deduplicates references", () => {
    const source = "var(--primary) var(--primary) var(--radius)";
    const tokens = extractTokenRefs(source);
    expect(tokens).toHaveLength(2);
    expect(tokens).toEqual(["--primary", "--radius"]);
  });
});

describe("debug_component: parseTokenValues", () => {
  it("extracts light and dark values for tokens", () => {
    const values = parseTokenValues(TOKENS_CSS, ["--primary", "--radius"]);
    expect(values["--primary"]).toEqual({
      light: "44% 0.017 286",
      dark: "55% 0.016 286",
    });
    expect(values["--radius"]).toEqual({
      light: "0.5rem",
      dark: "",
    });
  });

  it("returns empty for unknown tokens", () => {
    const values = parseTokenValues(TOKENS_CSS, ["--nonexistent"]);
    expect(Object.keys(values)).toHaveLength(0);
  });
});

describe("debug_component: diagnostics output", () => {
  it("builds complete diagnostic from button source", () => {
    const variants = parseCvaVariants(BUTTON_SOURCE);
    const tokenRefs = extractTokenRefs(BUTTON_SOURCE);
    const tokenValues = parseTokenValues(TOKENS_CSS, tokenRefs);

    // Verify we have meaningful diagnostics
    expect(Object.keys(variants).length).toBeGreaterThan(0);
    expect(tokenRefs.length).toBeGreaterThan(0);

    // Token values should be resolved
    if (tokenRefs.includes("--radius")) {
      expect(tokenValues["--radius"]).toBeDefined();
      expect(tokenValues["--radius"].light).toBe("0.5rem");
    }
  });
});
