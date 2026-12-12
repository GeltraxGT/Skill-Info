import { describe, it, expect } from "vitest";

// ---------------------------------------------------------------------------
// Color conversion tests
// ---------------------------------------------------------------------------

describe("oklchToHex", () => {
  it("produces valid hex strings", async () => {
    const { oklchToHex } = await import("../../../src/tui/util/color.js");
    const hex = oklchToHex(0.5, 0.1, 180);
    expect(hex).toMatch(/^#[0-9a-f]{6}$/);
  });

  it("black at L=0", async () => {
    const { oklchToHex } = await import("../../../src/tui/util/color.js");
    const hex = oklchToHex(0, 0, 0);
    expect(hex).toBe("#000000");
  });

  it("white at L=1, C=0", async () => {
    const { oklchToHex } = await import("../../../src/tui/util/color.js");
    const hex = oklchToHex(1, 0, 0);
    expect(hex).toBe("#ffffff");
  });

  it("produces different colors for different hues", async () => {
    const { oklchToHex } = await import("../../../src/tui/util/color.js");
    const red = oklchToHex(0.6, 0.2, 30);
    const green = oklchToHex(0.6, 0.2, 150);
    const blue = oklchToHex(0.6, 0.2, 260);
    expect(red).not.toBe(green);
    expect(green).not.toBe(blue);
    expect(red).not.toBe(blue);
  });
});

describe("hexToOklch", () => {
  it("converts black", async () => {
    const { hexToOklch } = await import("../../../src/tui/util/color.js");
    const result = hexToOklch("#000000");
    expect(result.l).toBeCloseTo(0, 1);
    expect(result.c).toBeCloseTo(0, 1);
  });

  it("converts white", async () => {
    const { hexToOklch } = await import("../../../src/tui/util/color.js");
    const result = hexToOklch("#ffffff");
    expect(result.l).toBeCloseTo(1, 1);
    expect(result.c).toBeCloseTo(0, 1);
  });

  it("handles short hex notation", async () => {
    const { hexToOklch } = await import("../../../src/tui/util/color.js");
    const short = hexToOklch("#fff");
    const long = hexToOklch("#ffffff");
    expect(short.l).toBeCloseTo(long.l, 2);
    expect(short.c).toBeCloseTo(long.c, 2);
  });

  it("handles hex without hash", async () => {
    const { hexToOklch } = await import("../../../src/tui/util/color.js");
    const withHash = hexToOklch("#ff0000");
    const noHash = hexToOklch("ff0000");
    expect(withHash.l).toBeCloseTo(noHash.l, 2);
  });
});

describe("oklchToHex/hexToOklch roundtrip", () => {
  it("roundtrips approximately for a saturated color", async () => {
    const { oklchToHex, hexToOklch } =
      await import("../../../src/tui/util/color.js");
    const original = { l: 0.6, c: 0.15, h: 120 };
    const hex = oklchToHex(original.l, original.c, original.h);
    const result = hexToOklch(hex);
    // Allow some loss due to sRGB gamut clamping and 8-bit quantization
    expect(result.l).toBeCloseTo(original.l, 1);
    expect(result.c).toBeCloseTo(original.c, 1);
    expect(result.h).toBeCloseTo(original.h, 0);
  });

  it("roundtrips approximately for a muted color", async () => {
    const { oklchToHex, hexToOklch } =
      await import("../../../src/tui/util/color.js");
    const original = { l: 0.7, c: 0.03, h: 280 };
    const hex = oklchToHex(original.l, original.c, original.h);
    const result = hexToOklch(hex);
    expect(result.l).toBeCloseTo(original.l, 1);
  });
});

// ---------------------------------------------------------------------------
// formatSliderBar
// ---------------------------------------------------------------------------

describe("formatSliderBar", () => {
  it("returns correct width", async () => {
    const { formatSliderBar } =
      await import("../../../src/tui/routes/theme-data.js");
    const bar = formatSliderBar(50, 0, 100, 20);
    expect(bar.length).toBe(20);
  });

  it("all filled at max", async () => {
    const { formatSliderBar } =
      await import("../../../src/tui/routes/theme-data.js");
    const bar = formatSliderBar(100, 0, 100, 10);
    expect(bar).toBe("\u2588".repeat(10));
  });

  it("all empty at min", async () => {
    const { formatSliderBar } =
      await import("../../../src/tui/routes/theme-data.js");
    const bar = formatSliderBar(0, 0, 100, 10);
    expect(bar).toBe("\u2591".repeat(10));
  });

  it("half filled at midpoint", async () => {
    const { formatSliderBar } =
      await import("../../../src/tui/routes/theme-data.js");
    const bar = formatSliderBar(50, 0, 100, 10);
    expect(bar).toBe("\u2588".repeat(5) + "\u2591".repeat(5));
  });

  it("clamps values above max", async () => {
    const { formatSliderBar } =
      await import("../../../src/tui/routes/theme-data.js");
    const bar = formatSliderBar(200, 0, 100, 10);
    expect(bar).toBe("\u2588".repeat(10));
  });

  it("clamps values below min", async () => {
    const { formatSliderBar } =
      await import("../../../src/tui/routes/theme-data.js");
    const bar = formatSliderBar(-50, 0, 100, 10);
    expect(bar).toBe("\u2591".repeat(10));
  });
});

// ---------------------------------------------------------------------------
// TOKEN_CATEGORIES
// ---------------------------------------------------------------------------

describe("TOKEN_CATEGORIES", () => {
  it("has all 4 categories", async () => {
    const { TOKEN_CATEGORIES } =
      await import("../../../src/tui/routes/theme-data.js");
    const cats = Object.keys(TOKEN_CATEGORIES);
    expect(cats).toContain("Colors");
    expect(cats).toContain("Surfaces");
    expect(cats).toContain("Borders");
    expect(cats).toContain("Shadows");
  });

  it("all categories have at least one token", async () => {
    const { TOKEN_CATEGORIES } =
      await import("../../../src/tui/routes/theme-data.js");
    for (const [cat, tokens] of Object.entries(TOKEN_CATEGORIES)) {
      expect(tokens.length, `${cat} should have tokens`).toBeGreaterThan(0);
    }
  });

  it("covers all tokens from getDefaultTokens", async () => {
    const { TOKEN_CATEGORIES, getDefaultTokens } =
      await import("../../../src/tui/routes/theme-data.js");
    const allCategoryTokens = Object.values(TOKEN_CATEGORIES).flat();
    const defaultTokenNames = Object.keys(getDefaultTokens());

    for (const name of defaultTokenNames) {
      expect(
        allCategoryTokens,
        `${name} should be in TOKEN_CATEGORIES`,
      ).toContain(name);
    }
    for (const name of allCategoryTokens) {
      expect(
        defaultTokenNames,
        `${name} should be in getDefaultTokens`,
      ).toContain(name);
    }
  });

  it("has no duplicate token names across categories", async () => {
    const { TOKEN_CATEGORIES } =
      await import("../../../src/tui/routes/theme-data.js");
    const all = Object.values(TOKEN_CATEGORIES).flat();
    const unique = new Set(all);
    expect(unique.size).toBe(all.length);
  });
});

// ---------------------------------------------------------------------------
// getDefaultTokens
// ---------------------------------------------------------------------------

describe("getDefaultTokens", () => {
  it("returns expected shape for each token", async () => {
    const { getDefaultTokens } =
      await import("../../../src/tui/routes/theme-data.js");
    const tokens = getDefaultTokens();

    for (const [name, val] of Object.entries(tokens)) {
      expect(typeof val.l, `${name}.l should be number`).toBe("number");
      expect(typeof val.c, `${name}.c should be number`).toBe("number");
      expect(typeof val.h, `${name}.h should be number`).toBe("number");
      expect(val.l, `${name}.l should be >= 0`).toBeGreaterThanOrEqual(0);
      expect(val.l, `${name}.l should be <= 100`).toBeLessThanOrEqual(100);
      expect(val.c, `${name}.c should be >= 0`).toBeGreaterThanOrEqual(0);
      expect(val.c, `${name}.c should be <= 0.5`).toBeLessThanOrEqual(0.5);
      expect(val.h, `${name}.h should be >= 0`).toBeGreaterThanOrEqual(0);
      expect(val.h, `${name}.h should be <= 360`).toBeLessThanOrEqual(360);
    }
  });

  it("has background and foreground tokens", async () => {
    const { getDefaultTokens } =
      await import("../../../src/tui/routes/theme-data.js");
    const tokens = getDefaultTokens();
    expect(tokens).toHaveProperty("background");
    expect(tokens).toHaveProperty("foreground");
    expect(tokens).toHaveProperty("primary");
  });

  it("returns a fresh object each call", async () => {
    const { getDefaultTokens } =
      await import("../../../src/tui/routes/theme-data.js");
    const a = getDefaultTokens();
    const b = getDefaultTokens();
    expect(a).not.toBe(b);
    expect(a).toEqual(b);
  });
});

// ---------------------------------------------------------------------------
// exportThemeCSS
// ---------------------------------------------------------------------------

describe("exportThemeCSS", () => {
  it("generates valid CSS block", async () => {
    const { exportThemeCSS } =
      await import("../../../src/tui/routes/theme-data.js");
    const css = exportThemeCSS({
      background: { l: 14.05, c: 0.004, h: 285.8 },
    });
    expect(css).toContain(":root {");
    expect(css).toContain("--background:");
    expect(css).toContain("}");
  });

  it("includes all provided tokens", async () => {
    const { exportThemeCSS, getDefaultTokens } =
      await import("../../../src/tui/routes/theme-data.js");
    const tokens = getDefaultTokens();
    const css = exportThemeCSS(tokens);
    for (const name of Object.keys(tokens)) {
      expect(css).toContain(`--${name}:`);
    }
  });
});

// ---------------------------------------------------------------------------
// getAllTokens
// ---------------------------------------------------------------------------

describe("getAllTokens", () => {
  it("returns flat array with name and category", async () => {
    const { getAllTokens } =
      await import("../../../src/tui/routes/theme-data.js");
    const tokens = getAllTokens();
    expect(tokens.length).toBeGreaterThan(0);
    for (const t of tokens) {
      expect(typeof t.name).toBe("string");
      expect(typeof t.category).toBe("string");
    }
  });

  it("matches TOKEN_CATEGORIES total count", async () => {
    const { getAllTokens, TOKEN_CATEGORIES } =
      await import("../../../src/tui/routes/theme-data.js");
    const total = Object.values(TOKEN_CATEGORIES).flat().length;
    expect(getAllTokens().length).toBe(total);
  });
});
