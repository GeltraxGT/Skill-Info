import { describe, it, expect } from "vitest";
import * as Y from "yjs";
import { generateThemeCSS } from "../src/theme/generate-css.js";
import {
  specToYDoc,
  yDocToThemeCSS,
  yDocToTheme,
} from "../src/yjs/doc-schema.js";
import { applyOps } from "../src/yjs/ops.js";
import { DEFAULT_SPEC, DEFAULT_THEME } from "../src/types.js";
import type { ThemeParams, SessionMeta } from "../src/types.js";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function makeMeta(): SessionMeta {
  return {
    id: "test-id",
    name: "Test",
    description: "",
    revision: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

function makeDoc(theme?: ThemeParams): Y.Doc {
  const doc = new Y.Doc();
  specToYDoc(doc, DEFAULT_SPEC, theme ?? DEFAULT_THEME, makeMeta());
  return doc;
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("generateThemeCSS", () => {
  it("generates CSS with :root and .dark blocks", () => {
    const css = generateThemeCSS(DEFAULT_THEME);
    expect(css).toContain(":root {");
    expect(css).toContain(".dark {");
  });

  it("contains --primary with the correct hue", () => {
    const css = generateThemeCSS({ ...DEFAULT_THEME, hue: 264 });
    // Primary in light mode should contain hue 264
    const rootBlock = css.split(".dark")[0];
    expect(rootBlock).toContain("--primary:");
    expect(rootBlock).toContain("264");
  });

  it("contains --radius with correct value", () => {
    const css = generateThemeCSS({ ...DEFAULT_THEME, radius: 10 });
    expect(css).toContain("--radius: 0.625rem");
  });

  it("contains all core semantic tokens", () => {
    const css = generateThemeCSS(DEFAULT_THEME);
    const requiredTokens = [
      "--background:",
      "--foreground:",
      "--muted:",
      "--muted-foreground:",
      "--border:",
      "--accent:",
      "--accent-foreground:",
      "--card:",
      "--card-foreground:",
      "--destructive:",
      "--destructive-foreground:",
      "--primary:",
      "--primary-foreground:",
      "--secondary:",
      "--secondary-foreground:",
      "--ring:",
      "--surface:",
      "--surface-foreground:",
      "--success:",
      "--warning:",
      "--info:",
    ];
    for (const token of requiredTokens) {
      expect(css).toContain(token);
    }
  });

  it("changing hue changes all color tokens", () => {
    const css1 = generateThemeCSS({ ...DEFAULT_THEME, hue: 30 });
    const css2 = generateThemeCSS({ ...DEFAULT_THEME, hue: 200 });

    // Primary should use the respective hue
    expect(css1).toContain("30");
    expect(css2).toContain("200");
    // They should be different
    expect(css1).not.toEqual(css2);
  });

  it("changing radius changes --radius value", () => {
    const small = generateThemeCSS({ ...DEFAULT_THEME, radius: 4 });
    const large = generateThemeCSS({ ...DEFAULT_THEME, radius: 16 });
    expect(small).toContain("--radius: 0.25rem");
    expect(large).toContain("--radius: 1rem");
  });

  it("changing font sets --font-sans", () => {
    const css = generateThemeCSS({
      ...DEFAULT_THEME,
      font: "inter",
    });
    expect(css).toContain("--font-sans: var(--font-inter);");
  });

  it("falls back to the default font when font is undefined", () => {
    const css = generateThemeCSS({ ...DEFAULT_THEME, font: undefined });
    expect(css).toContain("--font-sans: var(--font-geist-sans);");
  });

  it("dark block has inverted lightness for background/foreground", () => {
    const css = generateThemeCSS(DEFAULT_THEME);
    const darkBlock = css.split(".dark {")[1];
    // Dark background should be low lightness (~14%)
    expect(darkBlock).toMatch(/--background:\s*14/);
    // Dark foreground should be high lightness (~98%)
    expect(darkBlock).toMatch(/--foreground:\s*98/);
  });
});

describe("specToYDoc generates themeCSS", () => {
  it("populates themeCSS on doc creation", () => {
    const doc = makeDoc();
    const css = yDocToThemeCSS(doc);
    expect(css).toContain(":root {");
    expect(css).toContain(".dark {");
    expect(css).toContain("--primary:");
    doc.destroy();
  });

  it("themeCSS reflects the provided theme params", () => {
    const doc = makeDoc({
      hue: 120,
      chroma: 0.15,
      grayChroma: 0.02,
      radius: 12,
    });
    const css = yDocToThemeCSS(doc);
    expect(css).toContain("120"); // hue
    expect(css).toContain("--radius: 0.75rem");
    doc.destroy();
  });
});

describe("set_theme op auto-generates CSS", () => {
  it("updates themeCSS when set_theme op is applied", () => {
    const doc = makeDoc();
    const cssBefore = yDocToThemeCSS(doc);
    expect(cssBefore).toContain("253.8"); // default hue

    // Change hue to 120
    applyOps(doc, [{ op: "set_theme", theme: { hue: 120 } }]);

    const cssAfter = yDocToThemeCSS(doc);
    expect(cssAfter).toContain("120");
    expect(cssAfter).not.toContain("253.8"); // old hue should be gone from primary
    expect(cssAfter).toContain(":root {");
    expect(cssAfter).toContain(".dark {");
    doc.destroy();
  });

  it("updates radius in CSS when set_theme changes radius", () => {
    const doc = makeDoc();
    applyOps(doc, [{ op: "set_theme", theme: { radius: 24 } }]);

    const css = yDocToThemeCSS(doc);
    expect(css).toContain("--radius: 1.5rem");
    doc.destroy();
  });

  it("set_theme_css op still works for manual CSS override", () => {
    const doc = makeDoc();
    const custom = ":root { --primary: oklch(50% 0.2 180); }";
    applyOps(doc, [{ op: "set_theme_css", css: custom }]);

    const css = yDocToThemeCSS(doc);
    expect(css).toBe(custom);
    doc.destroy();
  });
});
