import type { OklchColor } from "./oklch-helpers";
import type { ThemeSemanticOverrides } from "../theme-values";
import { formatOklch, clamp } from "./oklch-helpers";

export interface ThemeParams {
  hue: number;
  chroma: number;
  lightness: number;
  grayChroma: number;
  semanticOverrides?: ThemeSemanticOverrides;
}

export interface GeneratedColors {
  light: Record<string, string>;
  dark: Record<string, string>;
}

/** Blend a semantic hue toward the primary hue by 12% for visual harmony */
function blendHue(
  semanticHue: number,
  primaryHue: number,
  factor = 0.12,
): number {
  let diff = primaryHue - semanticHue;
  if (diff > 180) diff -= 360;
  if (diff < -180) diff += 360;
  let result = semanticHue + diff * factor;
  if (result < 0) result += 360;
  if (result >= 360) result -= 360;
  return result;
}

/**
 * Improved accent foreground calculation that considers chroma.
 * High-chroma colors can appear lighter than their L value suggests,
 * so we adjust the threshold based on chroma.
 */
function calculateAccentForeground(
  l: number,
  c: number,
  _h: number,
): OklchColor {
  // Chroma makes colors appear more vivid/lighter perceptually.
  // Adjust threshold: higher chroma → lower lightness threshold for white text.
  const chromaBoost = c * 0.15;
  const threshold = 0.65 - chromaBoost;

  return l > threshold
    ? { l: 0.14, c: 0.004, h: 286 }
    : { l: 0.985, c: 0, h: 0 };
}

/** Parse an OKLCH value string like "48.23% 0.1938 27.64" into OklchColor */
function parseOklchValue(value: string): OklchColor {
  const parts = value.replace(/%/g, "").trim().split(/\s+/);
  const l = parseFloat(parts[0]);
  return {
    l: l > 1 ? l / 100 : l,
    c: parseFloat(parts[1]) || 0,
    h: parseFloat(parts[2]) || 0,
  };
}

/** Generate all theme color tokens from simplified parameters */
export function generateThemeColors(params: ThemeParams): GeneratedColors {
  const { hue, chroma, lightness, grayChroma, semanticOverrides } = params;

  // --- Primary ramp ---
  const primary: OklchColor = { l: lightness, c: chroma, h: hue };
  const primaryLight: OklchColor = {
    l: clamp(lightness + 0.17, 0, 1),
    c: clamp(chroma - 0.06, 0, 0.4),
    h: hue,
  };
  const primaryMiddle: OklchColor = {
    l: clamp(lightness + 0.07, 0, 1),
    c: clamp(chroma - 0.02, 0, 0.4),
    h: hue,
  };
  const primaryDark: OklchColor = {
    l: clamp(lightness - 0.09, 0, 1),
    c: clamp(chroma - 0.02, 0, 0.4),
    h: hue,
  };
  const primaryFg = calculateAccentForeground(lightness, chroma, hue);

  // --- Dark mode primary (slightly brighter) ---
  const primaryDarkMode: OklchColor = {
    l: clamp(lightness + 0.07, 0, 1),
    c: chroma,
    h: hue,
  };
  const primaryLightDarkMode: OklchColor = {
    l: clamp(lightness + 0.2, 0, 1),
    c: clamp(chroma - 0.06, 0, 0.4),
    h: hue,
  };
  const primaryMiddleDarkMode: OklchColor = {
    l: clamp(lightness + 0.13, 0, 1),
    c: clamp(chroma - 0.02, 0, 0.4),
    h: hue,
  };
  const primaryDarkDarkMode: OklchColor = {
    l: clamp(lightness - 0.03, 0, 1),
    c: clamp(chroma - 0.02, 0, 0.4),
    h: hue,
  };
  const primaryFgDarkMode = calculateAccentForeground(
    primaryDarkMode.l,
    primaryDarkMode.c,
    hue,
  );

  // --- Secondary (tinted gray) ---
  const secondaryLight: OklchColor = {
    l: 0.9671,
    c: clamp(grayChroma + 0.003, 0, 0.03),
    h: hue,
  };
  const secondaryFgLight: OklchColor = {
    l: 0.2103,
    c: clamp(grayChroma + 0.03, 0, 0.06),
    h: hue,
  };
  const secondaryDark: OklchColor = {
    l: 0.2784,
    c: clamp(grayChroma + 0.028, 0, 0.06),
    h: hue,
  };
  const secondaryFgDark: OklchColor = {
    l: 0.9843,
    c: clamp(grayChroma + 0.003, 0, 0.03),
    h: hue,
  };

  // --- Semantic colors (blended hues) ---
  const destructiveHue = blendHue(25, hue);
  const successHue = blendHue(149, hue);
  const warningHue = blendHue(71, hue);
  const infoHue = blendHue(260, hue);

  // Default generated semantic colors
  let destructiveLightColor: OklchColor = {
    l: 0.6368,
    c: 0.208,
    h: destructiveHue,
  };
  let destructiveDarkColor: OklchColor = {
    l: 0.3959,
    c: 0.133,
    h: destructiveHue,
  };
  let successLightColor: OklchColor = { l: 0.7205, c: 0.192, h: successHue };
  let successDarkColor: OklchColor = { l: 0.7999, c: 0.182, h: successHue };
  let warningLightColor: OklchColor = { l: 0.7697, c: 0.165, h: warningHue };
  let warningDarkColor: OklchColor = { l: 0.8611, c: 0.173, h: warningHue };
  const infoLight: OklchColor = { l: 0.6261, c: 0.186, h: infoHue };
  const infoDark: OklchColor = { l: 0.6261, c: 0.186, h: infoHue };

  // Optional foreground overrides for semantic colors
  let destructiveLightFg: OklchColor | undefined;
  let destructiveDarkFg: OklchColor | undefined;
  let successLightFg: OklchColor | undefined;
  let successDarkFg: OklchColor | undefined;
  let warningLightFg: OklchColor | undefined;
  let warningDarkFg: OklchColor | undefined;

  // Optional accent foreground overrides
  let primaryFgOverrideLight: OklchColor | undefined;
  let primaryFgOverrideDark: OklchColor | undefined;

  // Apply semantic overrides from brand presets
  if (semanticOverrides?.light) {
    const lo = semanticOverrides.light;
    if (lo.destructive) {
      destructiveLightColor = parseOklchValue(lo.destructive.color);
      if (lo.destructive.foreground)
        destructiveLightFg = parseOklchValue(lo.destructive.foreground);
    }
    if (lo.success) {
      successLightColor = parseOklchValue(lo.success.color);
      if (lo.success.foreground)
        successLightFg = parseOklchValue(lo.success.foreground);
    }
    if (lo.warning) {
      warningLightColor = parseOklchValue(lo.warning.color);
      if (lo.warning.foreground)
        warningLightFg = parseOklchValue(lo.warning.foreground);
    }
    if (lo.accentForeground) {
      primaryFgOverrideLight = parseOklchValue(lo.accentForeground);
    }
  }

  if (semanticOverrides?.dark) {
    const d = semanticOverrides.dark;
    if (d.destructive) {
      destructiveDarkColor = parseOklchValue(d.destructive.color);
      if (d.destructive.foreground)
        destructiveDarkFg = parseOklchValue(d.destructive.foreground);
    }
    if (d.success) {
      successDarkColor = parseOklchValue(d.success.color);
      if (d.success.foreground)
        successDarkFg = parseOklchValue(d.success.foreground);
    }
    if (d.warning) {
      warningDarkColor = parseOklchValue(d.warning.color);
      if (d.warning.foreground)
        warningDarkFg = parseOklchValue(d.warning.foreground);
    }
    if (d.accentForeground) {
      primaryFgOverrideDark = parseOklchValue(d.accentForeground);
    }
  }

  // --- Neutrals (from grayChroma + hue) ---
  const neutralHue = hue;
  const gc = grayChroma;

  // Light mode neutrals
  const bgLight: OklchColor = { l: 1.0, c: 0, h: 0 };
  const fgLight: OklchColor = {
    l: 0.1405,
    c: clamp(gc, 0, 0.02),
    h: neutralHue,
  };
  const cardLight: OklchColor = { l: 0.9848, c: 0, h: 0 };
  const mutedLight: OklchColor = { l: 0.9676, c: 0, h: 0 };
  const mutedFgLight: OklchColor = {
    l: 0.5519,
    c: clamp(gc + 0.01, 0, 0.03),
    h: neutralHue,
  };
  const accentLight: OklchColor = { l: 0.9676, c: 0, h: 0 };
  const accentFgLight: OklchColor = {
    l: 0.2103,
    c: clamp(gc, 0, 0.02),
    h: neutralHue,
  };
  const borderLight: OklchColor = {
    l: 0.9197,
    c: clamp(gc, 0, 0.02),
    h: neutralHue,
  };
  const borderLightLight: OklchColor = { l: 0.9601, c: 0, h: 0 };
  const borderDarkLight: OklchColor = {
    l: 0.7959,
    c: clamp(gc + 0.007, 0, 0.02),
    h: neutralHue,
  };
  const inputLight: OklchColor = {
    l: 0.9197,
    c: clamp(gc, 0, 0.02),
    h: neutralHue,
  };
  const surfaceLight: OklchColor = { l: 0.9848, c: 0, h: 0 };
  const surfaceFgLight: OklchColor = fgLight;

  // Dark mode neutrals
  const bgDark: OklchColor = {
    l: 0.1405,
    c: clamp(gc, 0, 0.02),
    h: neutralHue,
  };
  const fgDark: OklchColor = { l: 0.9848, c: 0, h: 0 };
  const cardDark: OklchColor = {
    l: 0.163,
    c: clamp(gc + 0.002, 0, 0.02),
    h: neutralHue,
  };
  const mutedDark: OklchColor = {
    l: 0.2741,
    c: clamp(gc + 0.002, 0, 0.02),
    h: neutralHue,
  };
  const mutedFgDark: OklchColor = {
    l: 0.7119,
    c: clamp(gc + 0.009, 0, 0.03),
    h: neutralHue,
  };
  const accentDark: OklchColor = {
    l: 0.2741,
    c: clamp(gc + 0.002, 0, 0.02),
    h: neutralHue,
  };
  const accentFgDark: OklchColor = { l: 0.9848, c: 0, h: 0 };
  const borderDark_: OklchColor = {
    l: 0.3151,
    c: clamp(gc + 0.003, 0, 0.02),
    h: neutralHue,
  };
  const borderLightDark: OklchColor = {
    l: 0.3727,
    c: clamp(gc + 0.004, 0, 0.02),
    h: neutralHue,
  };
  const borderDarkDark: OklchColor = {
    l: 0.2337,
    c: clamp(gc, 0, 0.02),
    h: neutralHue,
  };
  const inputDark: OklchColor = {
    l: 0.2741,
    c: clamp(gc + 0.002, 0, 0.02),
    h: neutralHue,
  };
  const surfaceDark: OklchColor = {
    l: 0.163,
    c: clamp(gc + 0.002, 0, 0.02),
    h: neutralHue,
  };
  const surfaceFgDark: OklchColor = fgDark;

  // Helper for auto-foreground on semantic colors
  const autoFg = (bg: OklchColor): OklchColor =>
    calculateAccentForeground(bg.l, bg.c, bg.h);

  const light: Record<string, string> = {
    "--background": formatOklch(bgLight),
    "--foreground": formatOklch(fgLight),
    "--card": formatOklch(cardLight),
    "--card-foreground": formatOklch(fgLight),
    "--popover": formatOklch(bgLight),
    "--popover-foreground": formatOklch(fgLight),
    "--primary": formatOklch(primary),
    "--primary-foreground": formatOklch(primaryFgOverrideLight ?? primaryFg),
    "--primary-light": formatOklch(primaryLight),
    "--primary-middle": formatOklch(primaryMiddle),
    "--primary-dark": formatOklch(primaryDark),
    "--secondary": formatOklch(secondaryLight),
    "--secondary-foreground": formatOklch(secondaryFgLight),
    "--muted": formatOklch(mutedLight),
    "--muted-foreground": formatOklch(mutedFgLight),
    "--accent": formatOklch(accentLight),
    "--accent-foreground": formatOklch(accentFgLight),
    "--destructive": formatOklch(destructiveLightColor),
    "--destructive-foreground": formatOklch(
      destructiveLightFg ?? autoFg(destructiveLightColor),
    ),
    "--success": formatOklch(successLightColor),
    "--success-foreground": formatOklch(
      successLightFg ?? autoFg(successLightColor),
    ),
    "--warning": formatOklch(warningLightColor),
    "--warning-foreground": formatOklch(
      warningLightFg ?? autoFg(warningLightColor),
    ),
    "--info": formatOklch(infoLight),
    "--info-foreground": formatOklch(autoFg(infoLight)),
    "--border": formatOklch(borderLight),
    "--border-light": formatOklch(borderLightLight),
    "--border-dark": formatOklch(borderDarkLight),
    "--input": formatOklch(inputLight),
    "--ring": formatOklch(primary),
    "--surface": formatOklch(surfaceLight),
    "--surface-foreground": formatOklch(surfaceFgLight),
    "--overlay": formatOklch(bgLight),
    "--overlay-foreground": formatOklch(fgLight),
    "--field-background": formatOklch(bgLight),
  };

  const dark: Record<string, string> = {
    "--background": formatOklch(bgDark),
    "--foreground": formatOklch(fgDark),
    "--card": formatOklch(cardDark),
    "--card-foreground": formatOklch(fgDark),
    "--popover": formatOklch(bgDark),
    "--popover-foreground": formatOklch(fgDark),
    "--primary": formatOklch(primaryDarkMode),
    "--primary-foreground": formatOklch(
      primaryFgOverrideDark ?? primaryFgDarkMode,
    ),
    "--primary-light": formatOklch(primaryLightDarkMode),
    "--primary-middle": formatOklch(primaryMiddleDarkMode),
    "--primary-dark": formatOklch(primaryDarkDarkMode),
    "--secondary": formatOklch(secondaryDark),
    "--secondary-foreground": formatOklch(secondaryFgDark),
    "--muted": formatOklch(mutedDark),
    "--muted-foreground": formatOklch(mutedFgDark),
    "--accent": formatOklch(accentDark),
    "--accent-foreground": formatOklch(accentFgDark),
    "--destructive": formatOklch(destructiveDarkColor),
    "--destructive-foreground": formatOklch(
      destructiveDarkFg ?? autoFg(destructiveDarkColor),
    ),
    "--success": formatOklch(successDarkColor),
    "--success-foreground": formatOklch(
      successDarkFg ?? autoFg(successDarkColor),
    ),
    "--warning": formatOklch(warningDarkColor),
    "--warning-foreground": formatOklch(
      warningDarkFg ?? autoFg(warningDarkColor),
    ),
    "--info": formatOklch(infoDark),
    "--info-foreground": formatOklch(autoFg(infoDark)),
    "--border": formatOklch(borderDark_),
    "--border-light": formatOklch(borderLightDark),
    "--border-dark": formatOklch(borderDarkDark),
    "--input": formatOklch(inputDark),
    "--ring": formatOklch(primaryDarkMode),
    "--surface": formatOklch(surfaceDark),
    "--surface-foreground": formatOklch(surfaceFgDark),
    "--overlay": formatOklch({
      l: 0.195,
      c: clamp(gc + 0.004, 0, 0.02),
      h: neutralHue,
    }),
    "--overlay-foreground": formatOklch(fgDark),
    "--field-background": formatOklch(cardDark),
  };

  return { light, dark };
}
