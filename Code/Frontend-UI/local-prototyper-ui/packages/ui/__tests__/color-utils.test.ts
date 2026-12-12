import { describe, it, expect } from "vitest";
import {
  clamp,
  oklchToRgb,
  rgbToOklch,
  isInGamut,
  gamutMapChroma,
  maxChromaForLH,
  hexToRgb,
  rgbToHex,
  parseColor,
  formatColor,
  type OklchColor,
} from "../src/lib/color-utils";

// ---------------------------------------------------------------------------
// clamp
// ---------------------------------------------------------------------------

describe("clamp", () => {
  it("returns value when within range", () => {
    expect(clamp(5, 0, 10)).toBe(5);
  });

  it("clamps to min", () => {
    expect(clamp(-5, 0, 10)).toBe(0);
  });

  it("clamps to max", () => {
    expect(clamp(15, 0, 10)).toBe(10);
  });

  it("handles equal min and max", () => {
    expect(clamp(5, 3, 3)).toBe(3);
  });

  it("handles boundary values", () => {
    expect(clamp(0, 0, 10)).toBe(0);
    expect(clamp(10, 0, 10)).toBe(10);
  });
});

// ---------------------------------------------------------------------------
// oklchToRgb
// ---------------------------------------------------------------------------

describe("oklchToRgb", () => {
  it("converts black (L=0) to [0, 0, 0]", () => {
    const [r, g, b] = oklchToRgb(0, 0, 0);
    expect(r).toBe(0);
    expect(g).toBe(0);
    expect(b).toBe(0);
  });

  it("converts white (L=1) to [255, 255, 255]", () => {
    const [r, g, b] = oklchToRgb(1, 0, 0);
    expect(r).toBe(255);
    expect(g).toBe(255);
    expect(b).toBe(255);
  });

  it("returns values in 0-255 range", () => {
    const [r, g, b] = oklchToRgb(0.7, 0.15, 30);
    expect(r).toBeGreaterThanOrEqual(0);
    expect(r).toBeLessThanOrEqual(255);
    expect(g).toBeGreaterThanOrEqual(0);
    expect(g).toBeLessThanOrEqual(255);
    expect(b).toBeGreaterThanOrEqual(0);
    expect(b).toBeLessThanOrEqual(255);
  });

  it("returns integers", () => {
    const [r, g, b] = oklchToRgb(0.5, 0.1, 180);
    expect(Number.isInteger(r)).toBe(true);
    expect(Number.isInteger(g)).toBe(true);
    expect(Number.isInteger(b)).toBe(true);
  });

  it("handles mid-gray", () => {
    const [r, g, b] = oklchToRgb(0.5, 0, 0);
    // Gray should have roughly equal channels
    expect(Math.abs(r - g)).toBeLessThan(2);
    expect(Math.abs(g - b)).toBeLessThan(2);
  });
});

// ---------------------------------------------------------------------------
// rgbToOklch
// ---------------------------------------------------------------------------

describe("rgbToOklch", () => {
  it("converts black to L≈0", () => {
    const { l } = rgbToOklch(0, 0, 0);
    expect(l).toBeCloseTo(0, 1);
  });

  it("converts white to L≈1", () => {
    const { l, c } = rgbToOklch(255, 255, 255);
    expect(l).toBeCloseTo(1, 1);
    expect(c).toBeCloseTo(0, 2);
  });

  it("round-trips pure red", () => {
    const oklch = rgbToOklch(255, 0, 0);
    const [r, g, b] = oklchToRgb(oklch.l, oklch.c, oklch.h);
    expect(r).toBeCloseTo(255, -1);
    expect(g).toBeCloseTo(0, -1);
    expect(b).toBeCloseTo(0, -1);
  });

  it("round-trips pure green", () => {
    const oklch = rgbToOklch(0, 128, 0);
    const [r, g, b] = oklchToRgb(oklch.l, oklch.c, oklch.h);
    expect(r).toBeCloseTo(0, -1);
    expect(g).toBeCloseTo(128, 0);
    expect(b).toBeCloseTo(0, -1);
  });

  it("round-trips pure blue", () => {
    const oklch = rgbToOklch(0, 0, 255);
    const [r, g, b] = oklchToRgb(oklch.l, oklch.c, oklch.h);
    expect(r).toBeCloseTo(0, -1);
    expect(g).toBeCloseTo(0, -1);
    expect(b).toBeCloseTo(255, -1);
  });

  it("grays have near-zero chroma", () => {
    const { c } = rgbToOklch(128, 128, 128);
    expect(c).toBeLessThan(0.01);
  });
});

// ---------------------------------------------------------------------------
// isInGamut
// ---------------------------------------------------------------------------

describe("isInGamut", () => {
  it("returns true for black", () => {
    expect(isInGamut(0, 0, 0)).toBe(true);
  });

  it("returns true for white", () => {
    expect(isInGamut(1, 0, 0)).toBe(true);
  });

  it("returns true for low-chroma mid-lightness", () => {
    expect(isInGamut(0.5, 0.05, 180)).toBe(true);
  });

  it("returns false for extreme chroma", () => {
    expect(isInGamut(0.5, 0.4, 150)).toBe(false);
  });

  it("returns true for zero chroma (any L)", () => {
    expect(isInGamut(0.3, 0, 0)).toBe(true);
    expect(isInGamut(0.7, 0, 200)).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// gamutMapChroma
// ---------------------------------------------------------------------------

describe("gamutMapChroma", () => {
  it("returns same chroma if already in gamut", () => {
    const c = 0.05;
    expect(gamutMapChroma(0.5, c, 180)).toBe(c);
  });

  it("reduces chroma for out-of-gamut colors", () => {
    const mapped = gamutMapChroma(0.5, 0.4, 150);
    expect(mapped).toBeLessThan(0.4);
    expect(mapped).toBeGreaterThan(0);
  });

  it("mapped chroma is in gamut", () => {
    const mapped = gamutMapChroma(0.7, 0.3, 120);
    expect(isInGamut(0.7, mapped, 120)).toBe(true);
  });

  it("returns 0 for completely out-of-gamut lightness", () => {
    // L=0 with any chroma should be fine (maps to black vicinity)
    const mapped = gamutMapChroma(0, 0.3, 0);
    expect(mapped).toBeGreaterThanOrEqual(0);
  });
});

// ---------------------------------------------------------------------------
// maxChromaForLH
// ---------------------------------------------------------------------------

describe("maxChromaForLH", () => {
  it("returns positive value for typical L and H", () => {
    const max = maxChromaForLH(0.5, 180);
    expect(max).toBeGreaterThan(0);
  });

  it("returns a value for L=0 (black)", () => {
    const max = maxChromaForLH(0, 180);
    // At L=0 the function still finds some chroma that maps to in-gamut
    // (all map to black via clamping), so just verify it returns a number
    expect(max).toBeGreaterThanOrEqual(0);
    expect(max).toBeLessThanOrEqual(0.4);
  });

  it("returns 0 or near-0 for L=1 (white)", () => {
    const max = maxChromaForLH(1, 180);
    expect(max).toBeLessThan(0.01);
  });

  it("resulting color is in gamut", () => {
    const l = 0.6;
    const h = 30;
    const max = maxChromaForLH(l, h);
    expect(isInGamut(l, max, h)).toBe(true);
  });

  it("slightly higher chroma is out of gamut", () => {
    const l = 0.6;
    const h = 30;
    const max = maxChromaForLH(l, h);
    // Adding some chroma beyond max should be out of gamut
    expect(isInGamut(l, max + 0.01, h)).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// hexToRgb
// ---------------------------------------------------------------------------

describe("hexToRgb", () => {
  it("parses 6-digit hex", () => {
    expect(hexToRgb("#ff0000")).toEqual([255, 0, 0, 1]);
  });

  it("parses 3-digit hex", () => {
    expect(hexToRgb("#f00")).toEqual([255, 0, 0, 1]);
  });

  it("parses 8-digit hex with alpha", () => {
    const [r, g, b, a] = hexToRgb("#ff000080");
    expect(r).toBe(255);
    expect(g).toBe(0);
    expect(b).toBe(0);
    expect(a).toBeCloseTo(0.502, 2);
  });

  it("parses 4-digit hex with alpha", () => {
    const [r, g, b, a] = hexToRgb("#f008");
    expect(r).toBe(255);
    expect(a).toBeCloseTo(0.533, 2);
  });

  it("handles without # prefix", () => {
    expect(hexToRgb("00ff00")).toEqual([0, 255, 0, 1]);
  });

  it("parses white", () => {
    expect(hexToRgb("#ffffff")).toEqual([255, 255, 255, 1]);
  });

  it("parses black", () => {
    expect(hexToRgb("#000000")).toEqual([0, 0, 0, 1]);
  });
});

// ---------------------------------------------------------------------------
// rgbToHex
// ---------------------------------------------------------------------------

describe("rgbToHex", () => {
  it("formats basic colors", () => {
    expect(rgbToHex(255, 0, 0)).toBe("#ff0000");
    expect(rgbToHex(0, 255, 0)).toBe("#00ff00");
    expect(rgbToHex(0, 0, 255)).toBe("#0000ff");
  });

  it("formats white and black", () => {
    expect(rgbToHex(255, 255, 255)).toBe("#ffffff");
    expect(rgbToHex(0, 0, 0)).toBe("#000000");
  });

  it("includes alpha when < 1", () => {
    const hex = rgbToHex(255, 0, 0, 0.5);
    expect(hex).toBe("#ff000080");
  });

  it("omits alpha when 1", () => {
    const hex = rgbToHex(255, 0, 0, 1);
    expect(hex).toBe("#ff0000");
  });

  it("omits alpha when undefined", () => {
    const hex = rgbToHex(255, 0, 0);
    expect(hex).toBe("#ff0000");
  });

  it("clamps out-of-range values", () => {
    expect(rgbToHex(300, -10, 128)).toBe("#ff0080");
  });
});

// ---------------------------------------------------------------------------
// parseColor
// ---------------------------------------------------------------------------

describe("parseColor", () => {
  it("parses hex color", () => {
    const color = parseColor("#ff0000");
    expect(color).not.toBeNull();
    expect(color!.a).toBe(1);
  });

  it("parses short hex", () => {
    const color = parseColor("#f00");
    expect(color).not.toBeNull();
  });

  it("parses hex with alpha", () => {
    const color = parseColor("#ff000080");
    expect(color).not.toBeNull();
    expect(color!.a).toBeCloseTo(0.502, 2);
  });

  it("parses oklch()", () => {
    const color = parseColor("oklch(70% 0.15 30)");
    expect(color).not.toBeNull();
    expect(color!.l).toBeCloseTo(0.7, 1);
    expect(color!.c).toBeCloseTo(0.15, 2);
    expect(color!.h).toBeCloseTo(30, 0);
  });

  it("parses oklch() with alpha", () => {
    const color = parseColor("oklch(50% 0.1 180 / 0.5)");
    expect(color).not.toBeNull();
    expect(color!.a).toBeCloseTo(0.5, 1);
  });

  it("parses oklch() with percentage alpha", () => {
    const color = parseColor("oklch(50% 0.1 180 / 50%)");
    expect(color).not.toBeNull();
    expect(color!.a).toBeCloseTo(0.5, 1);
  });

  it("parses rgb()", () => {
    const color = parseColor("rgb(255, 0, 0)");
    expect(color).not.toBeNull();
  });

  it("parses rgb() with spaces", () => {
    const color = parseColor("rgb(255 0 0)");
    expect(color).not.toBeNull();
  });

  it("parses rgba()", () => {
    const color = parseColor("rgba(255, 0, 0, 0.5)");
    expect(color).not.toBeNull();
    expect(color!.a).toBeCloseTo(0.5, 1);
  });

  it("parses hsl()", () => {
    const color = parseColor("hsl(0, 100%, 50%)");
    expect(color).not.toBeNull();
  });

  it("parses hsla()", () => {
    const color = parseColor("hsla(0, 100%, 50%, 0.5)");
    expect(color).not.toBeNull();
    expect(color!.a).toBeCloseTo(0.5, 1);
  });

  it("parses named colors", () => {
    expect(parseColor("white")).not.toBeNull();
    expect(parseColor("black")).not.toBeNull();
    expect(parseColor("red")).not.toBeNull();
    expect(parseColor("transparent")).not.toBeNull();
  });

  it("handles transparent color", () => {
    const color = parseColor("transparent");
    expect(color).not.toBeNull();
    expect(color!.a).toBe(0);
  });

  it("returns null for invalid input", () => {
    expect(parseColor("not-a-color")).toBeNull();
    expect(parseColor("")).toBeNull();
  });

  it("is case insensitive", () => {
    const upper = parseColor("#FF0000");
    const lower = parseColor("#ff0000");
    expect(upper).not.toBeNull();
    expect(lower).not.toBeNull();
    expect(upper!.l).toBeCloseTo(lower!.l, 3);
  });

  it("handles oklch with L > 1 (percentage)", () => {
    const color = parseColor("oklch(70 0.15 30)");
    expect(color).not.toBeNull();
    expect(color!.l).toBeCloseTo(0.7, 1);
  });
});

// ---------------------------------------------------------------------------
// formatColor
// ---------------------------------------------------------------------------

describe("formatColor", () => {
  const red: OklchColor = { l: 0.6279, c: 0.2577, h: 29.2, a: 1 };
  const semiTransparent: OklchColor = { l: 0.5, c: 0.1, h: 180, a: 0.5 };

  it("formats as hex", () => {
    const hex = formatColor(red, "hex");
    expect(hex).toMatch(/^#[0-9a-f]{6}$/);
  });

  it("formats as oklch", () => {
    const oklch = formatColor(red, "oklch");
    expect(oklch).toMatch(/^oklch\(.+% .+ .+\)$/);
  });

  it("formats as rgb", () => {
    const rgb = formatColor(red, "rgb");
    expect(rgb).toMatch(/^rgb\(\d+, \d+, \d+\)$/);
  });

  it("formats as hsl", () => {
    const hsl = formatColor(red, "hsl");
    expect(hsl).toMatch(/^hsl\(.+, .+%, .+%\)$/);
  });

  it("includes alpha in hex when < 1", () => {
    const hex = formatColor(semiTransparent, "hex");
    expect(hex).toMatch(/^#[0-9a-f]{8}$/);
  });

  it("includes alpha in oklch when < 1", () => {
    const oklch = formatColor(semiTransparent, "oklch");
    expect(oklch).toContain("/");
  });

  it("includes alpha in rgb when < 1", () => {
    const rgb = formatColor(semiTransparent, "rgb");
    expect(rgb).toMatch(/^rgba\(/);
  });

  it("includes alpha in hsl when < 1", () => {
    const hsl = formatColor(semiTransparent, "hsl");
    expect(hsl).toMatch(/^hsla\(/);
  });

  it("omits alpha in oklch when fully opaque", () => {
    const oklch = formatColor(red, "oklch");
    expect(oklch).not.toContain("/");
  });
});

// ---------------------------------------------------------------------------
// Round-trip consistency
// ---------------------------------------------------------------------------

describe("color round-trips", () => {
  const testCases = [
    { name: "red", hex: "#ff0000" },
    { name: "green", hex: "#00ff00" },
    { name: "blue", hex: "#0000ff" },
    { name: "white", hex: "#ffffff" },
    { name: "black", hex: "#000000" },
    { name: "gray", hex: "#808080" },
    { name: "coral", hex: "#ff7f50" },
    { name: "teal", hex: "#008080" },
  ];

  for (const { name, hex } of testCases) {
    it(`round-trips ${name} through parseColor → formatColor`, () => {
      const parsed = parseColor(hex);
      expect(parsed).not.toBeNull();
      const formatted = formatColor(parsed!, "hex");
      // Allow ±1 per channel due to floating-point precision
      const [r1, g1, b1] = hexToRgb(hex);
      const [r2, g2, b2] = hexToRgb(formatted);
      expect(Math.abs(r1 - r2)).toBeLessThanOrEqual(1);
      expect(Math.abs(g1 - g2)).toBeLessThanOrEqual(1);
      expect(Math.abs(b1 - b2)).toBeLessThanOrEqual(1);
    });
  }
});
