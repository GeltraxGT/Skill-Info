import { describe, it, expect } from "vitest";
import { generateThemeCSS } from "../src/theme/generate.js";
import type { ThemeParams } from "../src/session/types.js";

const DEFAULT_PARAMS: ThemeParams = {
  hue: 253.83,
  chroma: 0.195,
  grayChroma: 0.0015,
  radius: 8,
};

describe("generateThemeCSS", () => {
  it("output contains :root block", () => {
    const css = generateThemeCSS(DEFAULT_PARAMS);
    expect(css).toContain(":root {");
  });

  it("output contains .dark block", () => {
    const css = generateThemeCSS(DEFAULT_PARAMS);
    expect(css).toContain(".dark {");
  });

  it("output contains --primary token", () => {
    const css = generateThemeCSS(DEFAULT_PARAMS);
    expect(css).toContain("--primary:");
  });

  it("output contains --background token", () => {
    const css = generateThemeCSS(DEFAULT_PARAMS);
    expect(css).toContain("--background:");
  });

  it("output contains --foreground token", () => {
    const css = generateThemeCSS(DEFAULT_PARAMS);
    expect(css).toContain("--foreground:");
  });

  it("output contains --ring token", () => {
    const css = generateThemeCSS(DEFAULT_PARAMS);
    expect(css).toContain("--ring:");
  });

  it("output contains color-mix() derived tokens", () => {
    const css = generateThemeCSS(DEFAULT_PARAMS);
    expect(css).toContain("color-mix(");
    expect(css).toContain("--primary-hover:");
    expect(css).toContain("--surface-secondary:");
    expect(css).toContain("--surface-tertiary:");
  });

  it("output contains --radius", () => {
    const css = generateThemeCSS(DEFAULT_PARAMS);
    expect(css).toContain("--radius:");
    // 8px -> 0.5rem
    expect(css).toContain("0.5rem");
  });

  it("different hue values produce different CSS", () => {
    const css1 = generateThemeCSS({ ...DEFAULT_PARAMS, hue: 100 });
    const css2 = generateThemeCSS({ ...DEFAULT_PARAMS, hue: 300 });
    expect(css1).not.toBe(css2);
  });

  it("default font is geist when not provided", () => {
    const css = generateThemeCSS(DEFAULT_PARAMS);
    expect(css).toContain("--font-geist-sans");
  });

  it("custom font is used when provided", () => {
    const css = generateThemeCSS({ ...DEFAULT_PARAMS, font: "inter" });
    expect(css).toContain("--font-inter");
    expect(css).not.toContain("--font-geist-sans");
  });

  it("includes field border tokens", () => {
    const css = generateThemeCSS(DEFAULT_PARAMS);
    expect(css).toContain("--field-border:");
    expect(css).toContain("--field-border-hover:");
    expect(css).toContain("--field-border-invalid:");
  });

  it("includes dark-mode shadow tokens", () => {
    const css = generateThemeCSS(DEFAULT_PARAMS);
    expect(css).toContain("--shadow-surface:");
    expect(css).toContain("--shadow-overlay:");
  });
});
