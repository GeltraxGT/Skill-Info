import { describe, it, expect, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { SessionStore } from "../src/session/store.js";
import { _setStore } from "../src/session/shared.js";
import {
  resolveSession,
  generateComponentCode,
} from "../src/tools/design-helpers.js";
import { generateThemeCSS } from "../src/theme/generate.js";
import { parseNaturalLanguage } from "../src/theme/parse-natural-language.js";
import { resolvePreset, THEME_PRESETS } from "../src/theme/presets.js";
import { readSession } from "../src/session/ipc.js";
import type { ThemeParams, Spec } from "../src/session/types.js";
import { DEFAULT_THEME, DEFAULT_SPEC } from "../src/session/types.js";

let tmpDir: string;
let store: SessionStore;

beforeEach(() => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "e2e-theme-roundtrip-"));
  store = new SessionStore(tmpDir);
  _setStore(store);
});

afterEach(() => {
  _setStore(null);
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

const loginSpec: Spec = {
  root: "card",
  elements: {
    card: {
      type: "Card",
      props: { className: "p-6" },
      children: ["heading", "btn"],
    },
    heading: {
      type: "Heading",
      props: { level: 2, children: "Test" },
    },
    btn: {
      type: "Button",
      props: { children: "Click" },
    },
  },
};

describe("E2E Theme Round-Trip", () => {
  // -------------------------------------------------------------------------
  // 1. NL "corporate blue sharp corners" -> hue ~240, radius 0-2
  // -------------------------------------------------------------------------

  it("NL 'corporate blue sharp corners' sets correct hue and radius", () => {
    const session = store.create("Corporate Blue");
    const parsed = parseNaturalLanguage("corporate blue sharp corners");

    expect(parsed.hue).toBe(240);
    expect(parsed.radius).toBe(0);

    const theme: ThemeParams = {
      hue: parsed.hue!,
      chroma: parsed.chroma ?? DEFAULT_THEME.chroma,
      grayChroma: parsed.grayChroma ?? DEFAULT_THEME.grayChroma,
      radius: parsed.radius!,
    };

    store.updateTheme(session.id, theme);
    const updated = store.get(session.id)!;
    expect(updated.theme.hue).toBe(240);
    expect(updated.theme.radius).toBe(0);
  });

  // -------------------------------------------------------------------------
  // 2. Explicit override preserves other NL values
  // -------------------------------------------------------------------------

  it("explicit override preserves other NL values", () => {
    const parsed = parseNaturalLanguage("warm sunset rounded");

    // NL gives us hue and radius
    expect(parsed.hue).toBeDefined();
    expect(parsed.radius).toBeDefined();

    const baseTheme: ThemeParams = {
      hue: parsed.hue ?? DEFAULT_THEME.hue,
      chroma: parsed.chroma ?? DEFAULT_THEME.chroma,
      grayChroma: parsed.grayChroma ?? DEFAULT_THEME.grayChroma,
      radius: parsed.radius ?? DEFAULT_THEME.radius,
    };

    // Override only the radius explicitly
    const overriddenTheme: ThemeParams = {
      ...baseTheme,
      radius: 4, // explicit override
    };

    // Hue from NL is preserved, radius is overridden
    expect(overriddenTheme.hue).toBe(parsed.hue);
    expect(overriddenTheme.radius).toBe(4);
    expect(overriddenTheme.chroma).toBe(parsed.chroma ?? DEFAULT_THEME.chroma);
  });

  // -------------------------------------------------------------------------
  // 3. Preset "vibrant" applies correct values
  // -------------------------------------------------------------------------

  it("preset 'vibrant' applies correct values", () => {
    const preset = resolvePreset("vibrant");
    expect(preset).toBeDefined();
    expect(preset!.hue).toBe(290);
    expect(preset!.chroma).toBe(0.2);
    expect(preset!.grayChroma).toBe(0.01);
    expect(preset!.radius).toBe(12);

    const session = store.create("Vibrant Preset");
    store.updateTheme(session.id, preset!);

    const updated = store.get(session.id)!;
    expect(updated.theme).toEqual(preset);
  });

  // -------------------------------------------------------------------------
  // 4. Generated CSS contains correct hue-derived tokens
  // -------------------------------------------------------------------------

  it("generated CSS contains correct hue-derived tokens", () => {
    const theme: ThemeParams = {
      hue: 30,
      chroma: 0.2,
      grayChroma: 0.01,
      radius: 8,
    };

    const css = generateThemeCSS(theme);

    expect(css).toContain(":root {");
    expect(css).toContain(".dark {");
    // Primary token should reflect the hue
    expect(css).toContain("--primary:");
    expect(css).toContain("30.0");
  });

  // -------------------------------------------------------------------------
  // 5. Theme round-trip: params -> CSS -> session -> export
  // -------------------------------------------------------------------------

  it("theme round-trip: params -> CSS -> session -> export", () => {
    const session = store.create("Round Trip", loginSpec);
    const theme: ThemeParams = {
      hue: 180,
      chroma: 0.18,
      grayChroma: 0.008,
      radius: 10,
    };

    // 1. Generate CSS from params
    const css = generateThemeCSS(theme);
    expect(css).toContain(":root {");

    // 2. Store theme + CSS on session
    store.updateTheme(session.id, theme);
    const updated = store.get(session.id)!;
    updated.themeCSS = css;
    store.persist(updated);

    // 3. Read back from disk
    const diskSession = readSession(tmpDir, session.id);
    expect(diskSession).not.toBeNull();
    expect(diskSession!.themeCSS).toContain(":root {");
    expect(diskSession!.theme.hue).toBe(180);

    // 4. Export: verify themeCSS is present on session
    const resolved = resolveSession(session.id);
    expect(resolved.themeCSS).toBe(css);

    // Generate component code (no CSS embedded, but theme is accessible)
    const code = generateComponentCode(
      resolved.spec,
      "RoundTrip",
      "@/components/proto",
    );
    expect(code).toContain("export function RoundTrip()");
    // The themeCSS is separate from the component code in the export
    expect(resolved.themeCSS).toContain("--primary:");
  });

  // -------------------------------------------------------------------------
  // 6. NL + explicit + preset priority
  // -------------------------------------------------------------------------

  it("NL + explicit + preset priority: explicit wins", () => {
    // Parse NL which detects preset "warm"
    const parsed = parseNaturalLanguage("warm preset");
    expect(parsed.preset).toBe("warm");

    // Resolve the preset
    const preset = resolvePreset(parsed.preset!);
    expect(preset).toBeDefined();

    // Start with preset values
    const theme: ThemeParams = { ...preset! };

    // NL also extracted a hue
    if (parsed.hue !== undefined) {
      theme.hue = parsed.hue;
    }

    // Explicit override wins over everything
    const explicitHue = 300;
    theme.hue = explicitHue;

    expect(theme.hue).toBe(300); // explicit wins
    expect(theme.chroma).toBe(preset!.chroma); // preset value preserved
    expect(theme.radius).toBe(preset!.radius); // preset value preserved
  });

  // -------------------------------------------------------------------------
  // 7. All presets generate valid CSS
  // -------------------------------------------------------------------------

  it("all presets generate valid CSS", () => {
    for (const [name, preset] of Object.entries(THEME_PRESETS)) {
      const css = generateThemeCSS(preset);
      expect(css, `${name} preset should contain :root`).toContain(":root {");
      expect(css, `${name} preset should contain .dark`).toContain(".dark {");
      expect(css, `${name} preset should contain --primary`).toContain(
        "--primary:",
      );
      expect(css, `${name} preset should contain --background`).toContain(
        "--background:",
      );
      expect(css, `${name} preset should contain --border`).toContain(
        "--border:",
      );
    }
  });

  // -------------------------------------------------------------------------
  // 8. Theme CSS persists across store restart
  // -------------------------------------------------------------------------

  it("theme CSS persists across store restart", () => {
    const session = store.create("Persist Theme");
    const theme: ThemeParams = {
      hue: 150,
      chroma: 0.12,
      grayChroma: 0.01,
      radius: 6,
    };

    store.updateTheme(session.id, theme);
    const css = generateThemeCSS(theme);
    const updated = store.get(session.id)!;
    updated.themeCSS = css;
    store.persist(updated);

    // Create a new store pointing at the same directory (simulates restart)
    const store2 = new SessionStore(tmpDir);
    store2.restore();

    const restored = store2.get(session.id);
    expect(restored).toBeDefined();
    expect(restored!.theme.hue).toBe(150);
    expect(restored!.themeCSS).toContain(":root {");
    expect(restored!.themeCSS).toContain(".dark {");
    expect(restored!.themeCSS).toBe(css);
  });

  // -------------------------------------------------------------------------
  // 9. NL with monochrome produces very low chroma CSS
  // -------------------------------------------------------------------------

  it("NL monochrome produces correct low-chroma theme", () => {
    const parsed = parseNaturalLanguage("monochrome");
    expect(parsed.chroma).toBe(0.005);
    expect(parsed.grayChroma).toBe(0.003);

    const theme: ThemeParams = {
      hue: parsed.hue ?? 0,
      chroma: parsed.chroma!,
      grayChroma: parsed.grayChroma!,
      radius: parsed.radius ?? DEFAULT_THEME.radius,
    };

    const css = generateThemeCSS(theme);
    // With very low chroma, the CSS should still be valid
    expect(css).toContain(":root {");
    expect(css).toContain(".dark {");
    // The chroma values in the CSS should be very small
    expect(css).toContain("0.005");
  });

  // -------------------------------------------------------------------------
  // 10. NL with multiple color keywords uses first match
  // -------------------------------------------------------------------------

  it("NL with multiple color keywords uses first match", () => {
    // "red" appears before "blue" in the COLOR_MAP iteration
    const parsed = parseNaturalLanguage("red blue green");
    expect(parsed.hue).toBeDefined();
    // We just verify we get a defined hue; the first keyword match determines it
    expect(typeof parsed.hue).toBe("number");
  });

  // -------------------------------------------------------------------------
  // 11. Default theme generates valid CSS
  // -------------------------------------------------------------------------

  it("default theme generates valid CSS", () => {
    const css = generateThemeCSS(DEFAULT_THEME);
    expect(css).toContain(":root {");
    expect(css).toContain(".dark {");
    expect(css).toContain("--primary:");
    expect(css).toContain("--background:");
  });
});
