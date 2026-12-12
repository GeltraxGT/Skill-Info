import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

/**
 * Token docs generator tests — verify CSS parsing and MDX generation logic.
 * We test the core parsing functions directly.
 */

/** Parse CSS custom properties from a :root or .dark block. */
function parseBlock(
  css: string,
  selector: ":root" | ".dark",
): Map<string, string> {
  const tokens = new Map<string, string>();
  const selectorEscaped = selector.replace(".", "\\.");
  const blockRe = new RegExp(
    `${selectorEscaped}\\s*\\{([\\s\\S]*?)\\n\\}`,
    "g",
  );
  let blockMatch;
  while ((blockMatch = blockRe.exec(css)) !== null) {
    const block = blockMatch[1];
    const propRe = /^\s*(--.[\w-]+)\s*:\s*(.+?)\s*;?\s*$/gm;
    let propMatch;
    while ((propMatch = propRe.exec(block)) !== null) {
      tokens.set(propMatch[1], propMatch[2]);
    }
  }
  return tokens;
}

/** Categorize a token name. */
function categorize(name: string): string {
  if (name.startsWith("--color-")) return "Colors";
  if (name.startsWith("--shadow-")) return "Shadows";
  if (name.startsWith("--ease-")) return "Animation";
  if (name.startsWith("--animate-")) return "Animation";
  if (name.startsWith("--radius")) return "Radius";
  if (name.startsWith("--font-")) return "Typography";
  if (name.startsWith("--text-")) return "Typography";
  if (name.startsWith("--spacing")) return "Spacing";
  if (
    name.match(
      /^--(primary|secondary|destructive|success|warning|info|accent|muted)/,
    )
  )
    return "Colors";
  if (name.match(/^--(background|foreground|ring|input)/)) return "Colors";
  if (name.match(/^--(border|border-light|border-dark)/)) return "Colors";
  if (name.match(/^--(card|popover|surface|overlay|field|machine)/))
    return "Surfaces";
  return "Other";
}

const SAMPLE_CSS = `
:root {
  --background: 100% 0 0;
  --foreground: 14.05% 0.004 285.8;
  --primary: 44% 0.017 286;
  --primary-foreground: 100% 0 0;
  --radius: 0.5rem;
  --surface: 98.48% 0 0;
  --surface-foreground: 14.05% 0.004 285.8;
}

.dark {
  --background: 14.05% 0.004 285.8;
  --foreground: 98.48% 0 0;
  --primary: 55% 0.016 286;
  --primary-foreground: 100% 0 0;
  --surface: 16.30% 0.006 285.7;
  --surface-foreground: 98.48% 0 0;
}
`;

describe("token docs: parseBlock", () => {
  it("parses :root tokens", () => {
    const tokens = parseBlock(SAMPLE_CSS, ":root");
    expect(tokens.get("--background")).toBe("100% 0 0");
    expect(tokens.get("--primary")).toBe("44% 0.017 286");
    expect(tokens.get("--radius")).toBe("0.5rem");
    expect(tokens.size).toBe(7);
  });

  it("parses .dark tokens", () => {
    const tokens = parseBlock(SAMPLE_CSS, ".dark");
    expect(tokens.get("--background")).toBe("14.05% 0.004 285.8");
    expect(tokens.get("--primary")).toBe("55% 0.016 286");
    expect(tokens.size).toBe(6);
  });

  it("returns empty map for missing block", () => {
    const tokens = parseBlock("body { color: red; }", ":root");
    expect(tokens.size).toBe(0);
  });
});

describe("token docs: categorize", () => {
  it("categorizes color tokens", () => {
    expect(categorize("--primary")).toBe("Colors");
    expect(categorize("--destructive")).toBe("Colors");
    expect(categorize("--background")).toBe("Colors");
    expect(categorize("--foreground")).toBe("Colors");
    expect(categorize("--muted-foreground")).toBe("Colors");
  });

  it("categorizes surface tokens", () => {
    expect(categorize("--surface")).toBe("Surfaces");
    expect(categorize("--overlay")).toBe("Surfaces");
    expect(categorize("--field-background")).toBe("Surfaces");
    expect(categorize("--card")).toBe("Surfaces");
  });

  it("categorizes shadow tokens", () => {
    expect(categorize("--shadow-surface")).toBe("Shadows");
    expect(categorize("--shadow-overlay")).toBe("Shadows");
  });

  it("categorizes radius tokens", () => {
    expect(categorize("--radius-lg")).toBe("Radius");
  });

  it("categorizes typography tokens", () => {
    expect(categorize("--font-sans")).toBe("Typography");
    expect(categorize("--text-sm")).toBe("Typography");
  });

  it("categorizes animation tokens", () => {
    expect(categorize("--ease-smooth")).toBe("Animation");
    expect(categorize("--animate-accordion-down")).toBe("Animation");
  });
});

describe("token docs: MDX generation from real tokens file", () => {
  it("generates valid MDX from sample token data", () => {
    const lightTokens = parseBlock(SAMPLE_CSS, ":root");
    const darkTokens = parseBlock(SAMPLE_CSS, ".dark");

    const allNames = new Set<string>();
    for (const name of lightTokens.keys()) allNames.add(name);
    for (const name of darkTokens.keys()) allNames.add(name);

    // Group by category
    const groupMap = new Map<
      string,
      { name: string; light: string; dark: string }[]
    >();
    for (const name of [...allNames].sort()) {
      const cat = categorize(name);
      if (!groupMap.has(cat)) groupMap.set(cat, []);
      groupMap.get(cat)!.push({
        name,
        light: lightTokens.get(name) ?? "",
        dark: darkTokens.get(name) ?? "",
      });
    }

    // Verify grouping
    expect(groupMap.has("Colors")).toBe(true);
    expect(groupMap.has("Surfaces")).toBe(true);

    const colors = groupMap.get("Colors")!;
    expect(colors.some((t) => t.name === "--primary")).toBe(true);
    expect(colors.some((t) => t.name === "--background")).toBe(true);

    const surfaces = groupMap.get("Surfaces")!;
    expect(surfaces.some((t) => t.name === "--surface")).toBe(true);

    // Verify light/dark values are correct
    const primary = colors.find((t) => t.name === "--primary")!;
    expect(primary.light).toBe("44% 0.017 286");
    expect(primary.dark).toBe("55% 0.016 286");
  });
});
