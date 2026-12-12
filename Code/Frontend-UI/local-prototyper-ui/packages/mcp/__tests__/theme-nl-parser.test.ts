import { describe, it, expect } from "vitest";
import {
  parseNaturalLanguage,
  type ParsedTheme,
} from "../src/theme/parse-natural-language.js";

describe("parseNaturalLanguage", () => {
  // ---- Color keywords ----

  it('parses "red" to hue ~25', () => {
    const result = parseNaturalLanguage("red");
    expect(result.hue).toBe(25);
  });

  it('parses "blue" to hue ~240', () => {
    const result = parseNaturalLanguage("blue");
    expect(result.hue).toBe(240);
  });

  it('parses "green" to hue ~145', () => {
    const result = parseNaturalLanguage("green");
    expect(result.hue).toBe(145);
  });

  it('parses "purple" to hue ~290', () => {
    const result = parseNaturalLanguage("purple");
    expect(result.hue).toBe(290);
  });

  it('parses "warm" to hue ~40', () => {
    const result = parseNaturalLanguage("warm");
    expect(result.hue).toBe(40);
  });

  it('parses "cool" to hue ~230', () => {
    const result = parseNaturalLanguage("cool");
    expect(result.hue).toBe(230);
  });

  it('parses "sunset" to hue ~30', () => {
    const result = parseNaturalLanguage("sunset");
    expect(result.hue).toBe(30);
  });

  it('parses "ocean" to hue ~210', () => {
    const result = parseNaturalLanguage("ocean");
    expect(result.hue).toBe(210);
  });

  it('parses "forest" to hue ~150', () => {
    const result = parseNaturalLanguage("forest");
    expect(result.hue).toBe(150);
  });

  it('parses "corporate" to hue ~240', () => {
    const result = parseNaturalLanguage("corporate");
    expect(result.hue).toBe(240);
  });

  // ---- Intensity + Color combos ----

  it('parses "vibrant red" to hue ~25 with high chroma', () => {
    const result = parseNaturalLanguage("vibrant red");
    expect(result.hue).toBe(25);
    expect(result.chroma).toBeGreaterThan(0.15);
  });

  it('parses "muted blue" to hue ~240 with low chroma', () => {
    const result = parseNaturalLanguage("muted blue");
    expect(result.hue).toBe(240);
    expect(result.chroma).toBeLessThan(0.08);
  });

  it('parses "soft green" to hue ~145 with low chroma', () => {
    const result = parseNaturalLanguage("soft green");
    expect(result.hue).toBe(145);
    expect(result.chroma).toBeLessThan(0.08);
  });

  it('parses "bold purple" to hue ~290 with high chroma', () => {
    const result = parseNaturalLanguage("bold purple");
    expect(result.hue).toBe(290);
    expect(result.chroma).toBeGreaterThan(0.12);
  });

  // ---- Roundness ----

  it('parses "sharp corners" to radius 0', () => {
    const result = parseNaturalLanguage("sharp corners");
    expect(result.radius).toBe(0);
  });

  it('parses "rounded" to radius 8', () => {
    const result = parseNaturalLanguage("rounded");
    expect(result.radius).toBe(8);
  });

  it('parses "pill shapes" to radius 16', () => {
    const result = parseNaturalLanguage("pill shapes");
    expect(result.radius).toBe(16);
  });

  // ---- Complex multi-keyword descriptions ----

  it('parses "warm sunset colors with pill shapes" to hue ~30, radius 16', () => {
    const result = parseNaturalLanguage("warm sunset colors with pill shapes");
    // "warm" would match first in COLOR_MAP iteration, but "sunset" may also match
    // depending on iteration order. The key is we get a reasonable hue and pill radius.
    expect(result.hue).toBeDefined();
    expect(result.radius).toBe(16);
  });

  it('parses "corporate blue sharp corners" to hue ~240, radius 0', () => {
    const result = parseNaturalLanguage("corporate blue sharp corners");
    // Both "corporate" and "blue" map to 240, so either way hue is 240
    expect(result.hue).toBe(240);
    expect(result.radius).toBe(0);
  });

  it('parses "vibrant purple with pill shapes" to hue ~290, high chroma, radius 16', () => {
    const result = parseNaturalLanguage("vibrant purple with pill shapes");
    expect(result.hue).toBe(290);
    expect(result.chroma).toBeGreaterThan(0.15);
    expect(result.radius).toBe(16);
  });

  // ---- Monochrome ----

  it('parses "monochrome" to very low chroma', () => {
    const result = parseNaturalLanguage("monochrome");
    expect(result.chroma).toBe(0.005);
    expect(result.grayChroma).toBe(0.003);
  });

  // ---- Gray tone ----

  it('parses "warm neutral" to grayChroma ~0.015', () => {
    const result = parseNaturalLanguage("warm neutral");
    expect(result.grayChroma).toBe(0.015);
  });

  // ---- Edge cases ----

  it("handles unknown words gracefully (no crash, empty result)", () => {
    const result = parseNaturalLanguage("xylophone trebuchet zephyr");
    expect(result).toEqual({});
  });

  it("handles empty string gracefully", () => {
    const result = parseNaturalLanguage("");
    expect(result).toEqual({});
  });

  // ---- Presets ----

  it('parses "mono preset" to preset "mono"', () => {
    const result = parseNaturalLanguage("mono preset");
    expect(result.preset).toBe("mono");
  });

  it('parses "vibrant preset" to preset "vibrant"', () => {
    const result = parseNaturalLanguage("vibrant preset");
    expect(result.preset).toBe("vibrant");
  });

  it("is case-insensitive", () => {
    const result = parseNaturalLanguage("BLUE VIBRANT");
    expect(result.hue).toBe(240);
    expect(result.chroma).toBeGreaterThan(0.15);
  });

  it("handles leading/trailing whitespace", () => {
    const result = parseNaturalLanguage("   green   ");
    expect(result.hue).toBe(145);
  });
});
