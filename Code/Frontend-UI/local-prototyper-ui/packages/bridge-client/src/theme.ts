import type { ThemeParams } from "./types.js";

interface OklchColor {
  l: number;
  c: number;
  h: number;
}

const DEFAULT_LIGHTNESS = 0.6204;
const DEFAULT_FONT = "geist";
const DEFAULT_RADIUS_PX = 8;

const adaptiveColors: Record<string, { light: string; dark: string }> = {
  "oklch(0 0 0)": {
    light: "oklch(0 0 0)",
    dark: "oklch(0.9848 0 0)",
  },
};

const fontVariableMap: Record<string, string> = {
  geist: "var(--font-geist-sans)",
  inter: "var(--font-inter)",
  "dm-sans": "var(--font-dm-sans)",
  figtree: "var(--font-figtree)",
  outfit: "var(--font-outfit)",
  "plus-jakarta": "var(--font-plus-jakarta)",
  nunito: "var(--font-nunito)",
  raleway: "var(--font-raleway)",
  "source-sans": "var(--font-source-sans)",
  "work-sans": "var(--font-work-sans)",
  system: "var(--font-system)",
  serif: "var(--font-serif)",
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function formatOklch(color: OklchColor): string {
  return `${(color.l * 100).toFixed(2)}% ${color.c.toFixed(3)} ${color.h.toFixed(1)}`;
}

function autoForeground(bg: OklchColor): OklchColor {
  return bg.l > 0.65 ? { l: 0.14, c: 0.004, h: 286 } : { l: 0.985, c: 0, h: 0 };
}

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

function computeRadiusScale(
  baseValue: string,
  prefix: string,
): Record<string, string> {
  if (baseValue === "0") {
    return {
      [`${prefix}-xs`]: "0",
      [`${prefix}-sm`]: "0",
      [`${prefix}-md`]: "0",
      [`${prefix}-lg`]: "0",
      [`${prefix}-xl`]: "0",
      [`${prefix}-2xl`]: "0",
      [`${prefix}-3xl`]: "0",
      [`${prefix}-4xl`]: "0",
    };
  }

  const base = parseFloat(baseValue);

  return {
    [`${prefix}-xs`]: `${(base * 0.25).toFixed(4)}rem`,
    [`${prefix}-sm`]: `${(base * 0.5).toFixed(4)}rem`,
    [`${prefix}-md`]: `${base}rem`,
    [`${prefix}-lg`]: `${(base * 1.5).toFixed(4)}rem`,
    [`${prefix}-xl`]: `${(base * 2).toFixed(4)}rem`,
    [`${prefix}-2xl`]: `${(base * 3).toFixed(4)}rem`,
    [`${prefix}-3xl`]: `${(base * 4).toFixed(4)}rem`,
    [`${prefix}-4xl`]: `${(base * 6).toFixed(4)}rem`,
  };
}

function buildVarsCSS(vars: Record<string, string>): string {
  return Object.entries(vars)
    .map(([prop, value]) => `  ${prop}: ${value};`)
    .join("\n");
}

function buildColorVars(
  baseVars: Record<string, string>,
): Record<string, string> {
  const result: Record<string, string> = {};

  for (const [key, value] of Object.entries(baseVars)) {
    result[key] = value;
    result[`--color-${key.slice(2)}`] = `oklch(${value})`;
  }

  return result;
}

function buildDerivedVars(
  vars: Record<string, string>,
  mode: "light" | "dark",
): Record<string, string> {
  const result: Record<string, string> = {};

  const p = vars["--primary"];
  const pf = vars["--primary-foreground"];
  const d = vars["--destructive"];
  const df = vars["--destructive-foreground"];
  const s = vars["--success"];
  const sf = vars["--success-foreground"];
  const w = vars["--warning"];
  const wf = vars["--warning-foreground"];
  const a = vars["--accent"];
  const af = vars["--accent-foreground"];
  const surf = vars["--surface"];
  const surff = vars["--surface-foreground"];

  result["--primary-hover"] =
    `color-mix(in oklab, oklch(${p}) 90%, oklch(${pf}) 10%)`;
  result["--color-primary-hover"] = result["--primary-hover"];
  result["--destructive-hover"] =
    `color-mix(in oklab, oklch(${d}) 90%, oklch(${df}) 10%)`;
  result["--color-destructive-hover"] = result["--destructive-hover"];
  result["--success-hover"] =
    `color-mix(in oklab, oklch(${s}) 90%, oklch(${sf}) 10%)`;
  result["--color-success-hover"] = result["--success-hover"];
  result["--warning-hover"] =
    `color-mix(in oklab, oklch(${w}) 90%, oklch(${wf}) 10%)`;
  result["--color-warning-hover"] = result["--warning-hover"];
  result["--accent-hover"] =
    `color-mix(in oklab, oklch(${a}) 92%, oklch(${af}) 8%)`;
  result["--color-accent-hover"] = result["--accent-hover"];

  result["--primary-soft"] =
    `color-mix(in oklab, oklch(${p}) 15%, transparent)`;
  result["--color-primary-soft"] = result["--primary-soft"];
  result["--primary-soft-hover"] =
    `color-mix(in oklab, oklch(${p}) 20%, transparent)`;
  result["--color-primary-soft-hover"] = result["--primary-soft-hover"];
  result["--destructive-soft"] =
    `color-mix(in oklab, oklch(${d}) 15%, transparent)`;
  result["--color-destructive-soft"] = result["--destructive-soft"];
  result["--destructive-soft-hover"] =
    `color-mix(in oklab, oklch(${d}) 20%, transparent)`;
  result["--color-destructive-soft-hover"] = result["--destructive-soft-hover"];

  result["--surface-secondary"] =
    `color-mix(in oklab, oklch(${surf}) 94%, oklch(${surff}) 6%)`;
  result["--color-surface-secondary"] = result["--surface-secondary"];
  result["--surface-tertiary"] =
    `color-mix(in oklab, oklch(${surf}) 88%, oklch(${surff}) 12%)`;
  result["--color-surface-tertiary"] = result["--surface-tertiary"];

  if (mode === "light") {
    result["--field-border"] = "oklch(0% 0 0 / 0.12)";
    result["--color-field-border"] = "oklch(0% 0 0 / 0.12)";
    result["--field-border-hover"] = "oklch(0% 0 0 / 0.22)";
    result["--color-field-border-hover"] = "oklch(0% 0 0 / 0.22)";
  } else {
    result["--field-border"] = "oklch(100% 0 0 / 0.12)";
    result["--color-field-border"] = "oklch(100% 0 0 / 0.12)";
    result["--field-border-hover"] = "oklch(100% 0 0 / 0.22)";
    result["--color-field-border-hover"] = "oklch(100% 0 0 / 0.22)";
  }

  result["--field-border-invalid"] = `oklch(${d})`;
  result["--color-field-border-invalid"] = `oklch(${d})`;

  if (mode === "dark") {
    result["--shadow-surface"] = "none";
    result["--shadow-field"] = "inset 0 0 0 1px oklch(100% 0 0 / 0.06)";
    result["--shadow-overlay"] =
      "0 16px 48px oklch(0% 0 0 / 0.4), 0 2px 8px oklch(0% 0 0 / 0.3)";
  }

  return result;
}

function generateThemeColors(
  params: Required<
    Pick<ThemeParams, "hue" | "chroma" | "lightness" | "grayChroma">
  >,
): {
  light: Record<string, string>;
  dark: Record<string, string>;
} {
  const { hue, chroma, lightness, grayChroma } = params;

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
  const primaryFg = autoForeground(primary);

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
  const primaryFgDarkMode = autoForeground(primaryDarkMode);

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

  const destructiveHue = blendHue(25, hue);
  const successHue = blendHue(149, hue);
  const warningHue = blendHue(71, hue);
  const infoHue = blendHue(260, hue);
  const destructiveLight: OklchColor = {
    l: 0.6368,
    c: 0.208,
    h: destructiveHue,
  };
  const destructiveDark: OklchColor = {
    l: 0.3959,
    c: 0.133,
    h: destructiveHue,
  };
  const successLight: OklchColor = { l: 0.7205, c: 0.192, h: successHue };
  const successDark: OklchColor = { l: 0.7999, c: 0.182, h: successHue };
  const warningLight: OklchColor = { l: 0.7697, c: 0.165, h: warningHue };
  const warningDark: OklchColor = { l: 0.8611, c: 0.173, h: warningHue };
  const infoLight: OklchColor = { l: 0.6261, c: 0.186, h: infoHue };
  const infoDark: OklchColor = { l: 0.6261, c: 0.186, h: infoHue };

  const bgLight: OklchColor = { l: 1, c: 0, h: 0 };
  const fgLight: OklchColor = {
    l: 0.1405,
    c: clamp(grayChroma, 0, 0.02),
    h: hue,
  };
  const cardLight: OklchColor = { l: 0.9848, c: 0, h: 0 };
  const mutedLight: OklchColor = { l: 0.9676, c: 0, h: 0 };
  const mutedFgLight: OklchColor = {
    l: 0.5519,
    c: clamp(grayChroma + 0.01, 0, 0.03),
    h: hue,
  };
  const accentLight: OklchColor = { l: 0.9676, c: 0, h: 0 };
  const accentFgLight: OklchColor = {
    l: 0.2103,
    c: clamp(grayChroma, 0, 0.02),
    h: hue,
  };
  const borderLight: OklchColor = {
    l: 0.9197,
    c: clamp(grayChroma, 0, 0.02),
    h: hue,
  };
  const borderLightLight: OklchColor = { l: 0.9601, c: 0, h: 0 };
  const borderDarkLight: OklchColor = {
    l: 0.7959,
    c: clamp(grayChroma + 0.007, 0, 0.02),
    h: hue,
  };
  const inputLight: OklchColor = {
    l: 0.9197,
    c: clamp(grayChroma, 0, 0.02),
    h: hue,
  };
  const surfaceLight: OklchColor = { l: 0.9848, c: 0, h: 0 };

  const bgDark: OklchColor = {
    l: 0.1405,
    c: clamp(grayChroma, 0, 0.02),
    h: hue,
  };
  const fgDark: OklchColor = { l: 0.9848, c: 0, h: 0 };
  const cardDark: OklchColor = {
    l: 0.163,
    c: clamp(grayChroma + 0.002, 0, 0.02),
    h: hue,
  };
  const mutedDark: OklchColor = {
    l: 0.2741,
    c: clamp(grayChroma + 0.002, 0, 0.02),
    h: hue,
  };
  const mutedFgDark: OklchColor = {
    l: 0.7119,
    c: clamp(grayChroma + 0.009, 0, 0.03),
    h: hue,
  };
  const accentDark: OklchColor = {
    l: 0.2741,
    c: clamp(grayChroma + 0.002, 0, 0.02),
    h: hue,
  };
  const borderDark: OklchColor = {
    l: 0.3151,
    c: clamp(grayChroma + 0.003, 0, 0.02),
    h: hue,
  };
  const borderLightDark: OklchColor = {
    l: 0.3727,
    c: clamp(grayChroma + 0.004, 0, 0.02),
    h: hue,
  };
  const borderDarkDark: OklchColor = {
    l: 0.2337,
    c: clamp(grayChroma, 0, 0.02),
    h: hue,
  };
  const inputDark: OklchColor = {
    l: 0.2741,
    c: clamp(grayChroma + 0.002, 0, 0.02),
    h: hue,
  };
  const surfaceDark: OklchColor = {
    l: 0.163,
    c: clamp(grayChroma + 0.002, 0, 0.02),
    h: hue,
  };

  const light = {
    "--background": formatOklch(bgLight),
    "--foreground": formatOklch(fgLight),
    "--card": formatOklch(cardLight),
    "--card-foreground": formatOklch(fgLight),
    "--popover": formatOklch(bgLight),
    "--popover-foreground": formatOklch(fgLight),
    "--primary": formatOklch(primary),
    "--primary-foreground": formatOklch(primaryFg),
    "--primary-light": formatOklch(primaryLight),
    "--primary-middle": formatOklch(primaryMiddle),
    "--primary-dark": formatOklch(primaryDark),
    "--secondary": formatOklch(secondaryLight),
    "--secondary-foreground": formatOklch(secondaryFgLight),
    "--muted": formatOklch(mutedLight),
    "--muted-foreground": formatOklch(mutedFgLight),
    "--accent": formatOklch(accentLight),
    "--accent-foreground": formatOklch(accentFgLight),
    "--destructive": formatOklch(destructiveLight),
    "--destructive-foreground": formatOklch(autoForeground(destructiveLight)),
    "--success": formatOklch(successLight),
    "--success-foreground": formatOklch(autoForeground(successLight)),
    "--warning": formatOklch(warningLight),
    "--warning-foreground": formatOklch(autoForeground(warningLight)),
    "--info": formatOklch(infoLight),
    "--info-foreground": formatOklch(autoForeground(infoLight)),
    "--border": formatOklch(borderLight),
    "--border-light": formatOklch(borderLightLight),
    "--border-dark": formatOklch(borderDarkLight),
    "--input": formatOklch(inputLight),
    "--ring": formatOklch(primary),
    "--surface": formatOklch(surfaceLight),
    "--surface-foreground": formatOklch(fgLight),
    "--overlay": formatOklch(bgLight),
    "--overlay-foreground": formatOklch(fgLight),
    "--field-background": formatOklch(bgLight),
  };

  const dark = {
    "--background": formatOklch(bgDark),
    "--foreground": formatOklch(fgDark),
    "--card": formatOklch(cardDark),
    "--card-foreground": formatOklch(fgDark),
    "--popover": formatOklch(bgDark),
    "--popover-foreground": formatOklch(fgDark),
    "--primary": formatOklch(primaryDarkMode),
    "--primary-foreground": formatOklch(primaryFgDarkMode),
    "--primary-light": formatOklch(primaryLightDarkMode),
    "--primary-middle": formatOklch(primaryMiddleDarkMode),
    "--primary-dark": formatOklch(primaryDarkDarkMode),
    "--secondary": formatOklch(secondaryDark),
    "--secondary-foreground": formatOklch(secondaryFgDark),
    "--muted": formatOklch(mutedDark),
    "--muted-foreground": formatOklch(mutedFgDark),
    "--accent": formatOklch(accentDark),
    "--accent-foreground": formatOklch(fgDark),
    "--destructive": formatOklch(destructiveDark),
    "--destructive-foreground": formatOklch(autoForeground(destructiveDark)),
    "--success": formatOklch(successDark),
    "--success-foreground": formatOklch(autoForeground(successDark)),
    "--warning": formatOklch(warningDark),
    "--warning-foreground": formatOklch(autoForeground(warningDark)),
    "--info": formatOklch(infoDark),
    "--info-foreground": formatOklch(autoForeground(infoDark)),
    "--border": formatOklch(borderDark),
    "--border-light": formatOklch(borderLightDark),
    "--border-dark": formatOklch(borderDarkDark),
    "--input": formatOklch(inputDark),
    "--ring": formatOklch(primaryDarkMode),
    "--surface": formatOklch(surfaceDark),
    "--surface-foreground": formatOklch(fgDark),
    "--overlay": formatOklch({
      l: 0.195,
      c: clamp(grayChroma + 0.004, 0, 0.02),
      h: hue,
    }),
    "--overlay-foreground": formatOklch(fgDark),
    "--field-background": formatOklch(cardDark),
  };

  return { light, dark };
}

function resolveFontFamily(font?: string): string {
  if (!font) return fontVariableMap[DEFAULT_FONT];
  return fontVariableMap[font] ?? font;
}

function toRadiusRem(radius?: number): string {
  const px = radius ?? DEFAULT_RADIUS_PX;
  return `${(px / 16).toFixed(4).replace(/0+$/, "").replace(/\.$/, "")}rem`;
}

export function generateThemeCSS(params: ThemeParams): string {
  const lightness = params.lightness ?? DEFAULT_LIGHTNESS;
  const colors = generateThemeColors({
    hue: params.hue,
    chroma: params.chroma,
    lightness,
    grayChroma: params.grayChroma,
  });
  const radiusValue = toRadiusRem(params.radius);
  const accentKey = `oklch(${lightness} ${params.chroma} ${params.hue})`;
  const isAdaptive = accentKey in adaptiveColors;
  const fontFamily = resolveFontFamily(params.font);

  const lightVars = {
    ...buildColorVars(colors.light),
    ...buildDerivedVars(colors.light, "light"),
  };
  const darkVars = {
    ...buildColorVars(colors.dark),
    ...buildDerivedVars(colors.dark, "dark"),
  };

  if (isAdaptive) {
    const adaptive = adaptiveColors[accentKey];
    lightVars["--primary"] = adaptive.light
      .replace("oklch(", "")
      .replace(")", "");
    lightVars["--color-primary"] = adaptive.light;
    lightVars["--ring"] = lightVars["--primary"];
    lightVars["--color-ring"] = lightVars["--color-primary"];
    darkVars["--primary"] = adaptive.dark
      .replace("oklch(", "")
      .replace(")", "");
    darkVars["--color-primary"] = adaptive.dark;
    darkVars["--ring"] = darkVars["--primary"];
    darkVars["--color-ring"] = darkVars["--color-primary"];
  }

  const commonVars = {
    "--radius": radiusValue,
    "--field-radius": radiusValue,
    "--font-sans": fontFamily,
    "--font-heading": fontFamily,
    ...computeRadiusScale(radiusValue, "--radius"),
    ...computeRadiusScale(radiusValue, "--field-radius"),
  };

  return [
    ":root {",
    buildVarsCSS({ ...lightVars, ...commonVars }),
    "}",
    "",
    ".dark {",
    buildVarsCSS({ ...darkVars, ...commonVars }),
    "}",
  ].join("\n");
}
