import { describe, it, expect } from "vitest";
import { z } from "zod";
import {
  getPatterns,
  matchPatterns,
  getAlternatives,
  getAlternativesMap,
  formatAlternatives,
  defineCatalog,
  defineComponent,
  buildSystemPrompt,
} from "../../src/catalog";
import type { CompositionPattern } from "../../src/catalog";

// ---------------------------------------------------------------------------
// M5.1 — Composition Patterns Library
// ---------------------------------------------------------------------------

describe("getPatterns", () => {
  it("returns 10 patterns", () => {
    const patterns = getPatterns();
    expect(patterns).toHaveLength(10);
  });

  it("every pattern has required fields", () => {
    for (const pattern of getPatterns()) {
      expect(pattern.name).toBeTruthy();
      expect(pattern.description).toBeTruthy();
      expect(pattern.components.length).toBeGreaterThan(0);
      expect(pattern.keywords.length).toBeGreaterThan(0);
      expect(pattern.specSnippet).toBeDefined();
      expect(typeof pattern.specSnippet).toBe("object");
    }
  });

  it("pattern names are unique", () => {
    const names = getPatterns().map((p) => p.name);
    expect(new Set(names).size).toBe(names.length);
  });
});

describe("matchPatterns", () => {
  it('matches "login" to Login Form pattern', () => {
    const matched = matchPatterns("login");
    expect(matched.length).toBeGreaterThanOrEqual(1);
    expect(matched[0]!.name).toBe("Login Form");
  });

  it('matches "sign in form" to Login Form pattern', () => {
    const matched = matchPatterns("sign in form");
    expect(matched.some((p) => p.name === "Login Form")).toBe(true);
  });

  it('matches "dashboard metrics" to Dashboard Metric pattern', () => {
    const matched = matchPatterns("dashboard metrics");
    expect(matched.some((p) => p.name === "Dashboard Metric")).toBe(true);
  });

  it('matches "settings page" to Settings Page pattern', () => {
    const matched = matchPatterns("settings page");
    expect(matched.some((p) => p.name === "Settings Page")).toBe(true);
  });

  it('matches "confirmation dialog" to Confirmation Dialog pattern', () => {
    const matched = matchPatterns("confirmation dialog");
    expect(matched.some((p) => p.name === "Confirmation Dialog")).toBe(true);
  });

  it('matches "file browser" to File Browser pattern', () => {
    const matched = matchPatterns("file browser");
    expect(matched.some((p) => p.name === "File Browser")).toBe(true);
  });

  it('matches "color picker" to Color Settings pattern', () => {
    const matched = matchPatterns("color picker");
    expect(matched.some((p) => p.name === "Color Settings")).toBe(true);
  });

  it("returns default pattern for random gibberish", () => {
    const matched = matchPatterns("xyzzy florbak zazzle");
    expect(matched).toHaveLength(1);
    expect(matched[0]!.name).toBe("Login Form");
  });

  it("returns at most 3 patterns", () => {
    // Use a prompt that could match many patterns
    const matched = matchPatterns(
      "build a card with buttons and inputs for settings",
    );
    expect(matched.length).toBeLessThanOrEqual(3);
  });

  it("keywords are case-insensitive", () => {
    const lower = matchPatterns("login");
    const upper = matchPatterns("LOGIN");
    const mixed = matchPatterns("Login");
    expect(lower[0]!.name).toBe(upper[0]!.name);
    expect(lower[0]!.name).toBe(mixed[0]!.name);
  });
});

// ---------------------------------------------------------------------------
// M5.3 — Component Alternatives Map
// ---------------------------------------------------------------------------

describe("getAlternatives", () => {
  it("returns alternatives for Button", () => {
    const alts = getAlternatives("Button");
    expect(alts.length).toBeGreaterThan(0);
    expect(alts.some((a) => a.component === "Toggle")).toBe(true);
  });

  it("returns alternatives for Select", () => {
    const alts = getAlternatives("Select");
    expect(alts.length).toBeGreaterThan(0);
    expect(alts.some((a) => a.component === "RadioGroup")).toBe(true);
    expect(alts.some((a) => a.component === "Combobox")).toBe(true);
  });

  it("returns alternatives for Dialog", () => {
    const alts = getAlternatives("Dialog");
    expect(alts.length).toBeGreaterThan(0);
    expect(alts.some((a) => a.component === "Drawer")).toBe(true);
    expect(alts.some((a) => a.component === "AlertDialog")).toBe(true);
  });

  it("returns alternatives for Input", () => {
    const alts = getAlternatives("Input");
    expect(alts.length).toBeGreaterThan(0);
    expect(alts.some((a) => a.component === "Textarea")).toBe(true);
    expect(alts.some((a) => a.component === "NumberField")).toBe(true);
  });

  it("returns empty array for unknown component", () => {
    expect(getAlternatives("UnknownWidget")).toEqual([]);
  });

  it("every alternative has component and reason", () => {
    const map = getAlternativesMap();
    for (const [, alts] of Object.entries(map)) {
      for (const alt of alts) {
        expect(alt.component).toBeTruthy();
        expect(alt.reason).toBeTruthy();
      }
    }
  });
});

describe("getAlternativesMap", () => {
  it("covers at least 10 key components", () => {
    const map = getAlternativesMap();
    expect(Object.keys(map).length).toBeGreaterThanOrEqual(10);
  });
});

describe("formatAlternatives", () => {
  it("formats Button alternatives as readable string", () => {
    const result = formatAlternatives("Button");
    expect(result).toContain("Alternatives:");
    expect(result).toContain("Toggle");
    expect(result).toContain("SegmentedControl");
  });

  it("returns empty string for unknown component", () => {
    expect(formatAlternatives("UnknownWidget")).toBe("");
  });
});

// ---------------------------------------------------------------------------
// M5.2 — Smart Prompt Construction
// ---------------------------------------------------------------------------

describe("buildSystemPrompt with patterns", () => {
  const catalog = defineCatalog({
    components: {
      Button: defineComponent({
        props: z.object({ label: z.string() }),
        description: "A button",
      }),
      Input: defineComponent({
        props: z.object({ value: z.string().optional() }),
        description: "Text input",
      }),
    },
  });

  it("includes matched patterns when userPrompt is provided", () => {
    const prompt = buildSystemPrompt(catalog, {
      userPrompt: "build a login form",
    });
    expect(prompt).toContain("COMPOSITION PATTERNS");
    expect(prompt).toContain("Login Form");
  });

  it("includes default pattern when userPrompt has no match", () => {
    const prompt = buildSystemPrompt(catalog, { userPrompt: "xyzzy florbak" });
    expect(prompt).toContain("COMPOSITION PATTERNS");
    expect(prompt).toContain("Login Form");
  });

  it("includes default pattern when no userPrompt is provided", () => {
    const prompt = buildSystemPrompt(catalog);
    expect(prompt).toContain("COMPOSITION PATTERNS");
    expect(prompt).toContain("Login Form");
  });

  it("includes alternatives for key components", () => {
    const prompt = buildSystemPrompt(catalog, { userPrompt: "test" });
    expect(prompt).toContain("Alternatives:");
    expect(prompt).toContain("Button");
  });

  it("matched patterns include spec snippets", () => {
    const prompt = buildSystemPrompt(catalog, { userPrompt: "login page" });
    expect(prompt).toContain("Example spec snippet:");
    expect(prompt).toContain("email");
  });

  it("prompt stays manageable in size", () => {
    // Rough token count: chars / 4 should stay under 8000 tokens
    const prompt = buildSystemPrompt(catalog, {
      userPrompt: "build a settings page",
    });
    const estimatedTokens = prompt.length / 4;
    expect(estimatedTokens).toBeLessThan(8000);
  });
});
