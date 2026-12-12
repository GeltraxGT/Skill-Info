import type { ThemeParams } from "../session/types.js";

export const THEME_PRESETS: Record<string, ThemeParams> = {
  default: {
    hue: 253.83,
    chroma: 0.195,
    lightness: 0.6204,
    grayChroma: 0.0015,
    radius: 8,
    font: "geist",
  },
  warm: {
    hue: 35,
    chroma: 0.12,
    lightness: 0.6204,
    grayChroma: 0.015,
    radius: 8,
    font: "geist",
  },
  mono: {
    hue: 0,
    chroma: 0.005,
    lightness: 0.6204,
    grayChroma: 0.003,
    radius: 4,
    font: "geist",
  },
  vibrant: {
    hue: 290,
    chroma: 0.2,
    lightness: 0.6204,
    grayChroma: 0.01,
    radius: 12,
    font: "geist",
  },
  minimal: {
    hue: 220,
    chroma: 0.04,
    lightness: 0.6204,
    grayChroma: 0.005,
    radius: 2,
    font: "geist",
  },
};

export function resolvePreset(name: string): ThemeParams | undefined {
  return THEME_PRESETS[name.toLowerCase()];
}
