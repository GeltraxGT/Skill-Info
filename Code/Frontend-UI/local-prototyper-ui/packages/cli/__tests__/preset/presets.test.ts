import { describe, it, expect } from "vitest";
import { PRESETS, PRESET_NAMES, type Preset } from "../../src/preset/index.js";
import { ICON_LIBRARY_NAMES } from "../../src/icons/index.js";

describe("presets", () => {
  it("has at least 3 presets", () => {
    expect(PRESET_NAMES.length).toBeGreaterThanOrEqual(3);
  });

  it("includes default, warm, mono, vibrant, minimal", () => {
    expect(PRESET_NAMES).toContain("default");
    expect(PRESET_NAMES).toContain("warm");
    expect(PRESET_NAMES).toContain("mono");
    expect(PRESET_NAMES).toContain("vibrant");
    expect(PRESET_NAMES).toContain("minimal");
  });

  for (const presetName of PRESET_NAMES) {
    describe(presetName, () => {
      const preset: Preset = PRESETS[presetName];

      it("has matching name field", () => {
        expect(preset.name).toBe(presetName);
      });

      it("has a non-empty displayName and description", () => {
        expect(preset.displayName.length).toBeGreaterThan(0);
        expect(preset.description.length).toBeGreaterThan(0);
      });

      it("references a valid icon library", () => {
        expect(ICON_LIBRARY_NAMES).toContain(preset.iconLibrary);
      });

      it("has valid theme values", () => {
        expect(preset.theme.hue).toBeGreaterThanOrEqual(0);
        expect(preset.theme.hue).toBeLessThanOrEqual(360);
        expect(preset.theme.chroma).toBeGreaterThanOrEqual(0);
        expect(preset.theme.chroma).toBeLessThanOrEqual(0.4);
        expect(preset.theme.grayChroma).toBeGreaterThanOrEqual(0);
        expect(preset.theme.grayChroma).toBeLessThanOrEqual(0.03);
        expect(preset.theme.radius).toBeGreaterThanOrEqual(0);
      });
    });
  }
});
