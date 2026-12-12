import { describe, it, expect } from "vitest";
import { generateThemeCSS, getDefaultTheme } from "../src/theme-generate.js";

describe("theme-generate", () => {
  describe("getDefaultTheme", () => {
    it("returns default values", () => {
      const defaults = getDefaultTheme();
      expect(defaults.hue).toBe(286);
      expect(defaults.chroma).toBe(0.017);
      expect(defaults.grayChroma).toBe(0.004);
      expect(defaults.radius).toBe(8);
      expect(defaults.font).toBe("geist");
    });
  });

  describe("generateThemeCSS", () => {
    it("generates CSS with :root and .dark blocks", () => {
      const css = generateThemeCSS(getDefaultTheme());
      expect(css).toContain(":root {");
      expect(css).toContain(".dark {");
    });

    it("generates CSS with custom hue", () => {
      const css = generateThemeCSS({
        hue: 200,
        chroma: 0.1,
        grayChroma: 0.01,
        radius: 12,
        font: "inter",
      });

      // Check that the hue appears in primary tokens
      expect(css).toContain("--primary:");
      expect(css).toContain("200");
      // Check the font variable
      expect(css).toContain("var(--font-inter-sans)");
      // Check that radius is converted to rem
      expect(css).toContain("--radius: 0.75rem");
    });

    it("includes all required token sections", () => {
      const css = generateThemeCSS(getDefaultTheme());

      // Light mode tokens
      expect(css).toContain("--background:");
      expect(css).toContain("--foreground:");
      expect(css).toContain("--primary:");
      expect(css).toContain("--primary-foreground:");
      expect(css).toContain("--secondary:");
      expect(css).toContain("--muted:");
      expect(css).toContain("--accent:");
      expect(css).toContain("--destructive:");
      expect(css).toContain("--border:");
      expect(css).toContain("--ring:");
      expect(css).toContain("--surface:");
      expect(css).toContain("--field-background:");

      // Derived tokens
      expect(css).toContain("--primary-hover:");
      expect(css).toContain("--primary-soft:");
      expect(css).toContain("--overlay-backdrop:");

      // Dark mode specifics
      expect(css).toContain("--shadow-surface: none;");
      expect(css).toContain("--shadow-overlay:");
    });

    it("generates valid OKLCH values", () => {
      const css = generateThemeCSS({
        hue: 120,
        chroma: 0.05,
        grayChroma: 0.005,
        radius: 4,
        font: "system",
      });

      // OKLCH values should be "L% C H" format
      const rootMatch = css.match(/:root \{([\s\S]*?)\n\}/);
      expect(rootMatch).not.toBeNull();

      // Check that --primary has a proper OKLCH triplet
      const primaryMatch = rootMatch![1].match(
        /--primary:\s*([\d.]+%\s+[\d.]+\s+[\d.]+)/,
      );
      expect(primaryMatch).not.toBeNull();
    });

    it("uses color-mix for derived tokens", () => {
      const css = generateThemeCSS(getDefaultTheme());
      expect(css).toContain("color-mix(in oklab");
      expect(css).toContain("--surface-secondary: color-mix");
      expect(css).toContain("--surface-tertiary: color-mix");
    });

    it("includes status colors unchanged", () => {
      const css = generateThemeCSS({
        hue: 0,
        chroma: 0.3,
        grayChroma: 0.02,
        radius: 16,
        font: "monospace",
      });

      // Status colors should be fixed regardless of theme params
      expect(css).toContain("--success: 72.05% 0.192 149.5;");
      expect(css).toContain("--warning: 76.97% 0.165 70.6;");
      expect(css).toContain("--info: 62.61% 0.186 259.6;");
    });

    it("includes generation comment with params", () => {
      const css = generateThemeCSS({
        hue: 180,
        chroma: 0.05,
        grayChroma: 0.01,
        radius: 10,
        font: "fira",
      });
      expect(css).toContain("hue: 180");
      expect(css).toContain("chroma: 0.05");
      expect(css).toContain("radius: 10px");
      expect(css).toContain("font: fira");
    });
  });
});
