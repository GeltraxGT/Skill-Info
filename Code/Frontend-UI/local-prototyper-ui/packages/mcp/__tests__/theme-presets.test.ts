import { describe, it, expect } from "vitest";
import { THEME_PRESETS, resolvePreset } from "../src/theme/presets.js";
import type { ThemeParams } from "../src/session/types.js";

describe("Theme Presets", () => {
  it("resolvePreset('default') returns valid ThemeParams", () => {
    const preset = resolvePreset("default");
    expect(preset).toBeDefined();
    expect(preset!.hue).toBe(253.83);
    expect(preset!.chroma).toBe(0.195);
    expect(preset!.grayChroma).toBe(0.0015);
    expect(preset!.radius).toBe(8);
  });

  it("resolvePreset('warm') returns warm preset", () => {
    const preset = resolvePreset("warm");
    expect(preset).toBeDefined();
    expect(preset!.hue).toBe(35);
    expect(preset!.chroma).toBe(0.12);
    expect(preset!.grayChroma).toBe(0.015);
  });

  it("resolvePreset('VIBRANT') is case-insensitive", () => {
    const preset = resolvePreset("VIBRANT");
    expect(preset).toBeDefined();
    expect(preset!.hue).toBe(290);
    expect(preset!.chroma).toBe(0.2);
  });

  it("resolvePreset('nonexistent') returns undefined", () => {
    const preset = resolvePreset("nonexistent");
    expect(preset).toBeUndefined();
  });

  it("all presets have valid hue/chroma/radius ranges", () => {
    for (const [name, preset] of Object.entries(THEME_PRESETS)) {
      expect(preset.hue, `${name}.hue`).toBeGreaterThanOrEqual(0);
      expect(preset.hue, `${name}.hue`).toBeLessThanOrEqual(360);
      expect(preset.chroma, `${name}.chroma`).toBeGreaterThanOrEqual(0);
      expect(preset.chroma, `${name}.chroma`).toBeLessThanOrEqual(0.4);
      expect(preset.grayChroma, `${name}.grayChroma`).toBeGreaterThanOrEqual(0);
      expect(preset.grayChroma, `${name}.grayChroma`).toBeLessThanOrEqual(0.03);
      expect(preset.radius, `${name}.radius`).toBeGreaterThanOrEqual(0);
    }
  });

  it("THEME_PRESETS contains all 5 presets", () => {
    expect(Object.keys(THEME_PRESETS)).toEqual(
      expect.arrayContaining(["default", "warm", "mono", "vibrant", "minimal"]),
    );
    expect(Object.keys(THEME_PRESETS)).toHaveLength(5);
  });

  it("mono preset has very low chroma for monochrome look", () => {
    const preset = resolvePreset("mono");
    expect(preset).toBeDefined();
    expect(preset!.chroma).toBeLessThan(0.01);
    expect(preset!.grayChroma).toBeLessThan(0.005);
  });

  it("minimal preset has low chroma and small radius", () => {
    const preset = resolvePreset("minimal");
    expect(preset).toBeDefined();
    expect(preset!.chroma).toBeLessThan(0.1);
    expect(preset!.radius).toBeLessThanOrEqual(4);
  });
});
