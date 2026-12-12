import type { RadiusId } from "./constants";

// ── Semantic Override Types ──────────────────────────────────────────────────

export interface SemanticColorOverride {
  /** OKLCH color values e.g. "0.5148 0.1337 146.82" (without oklch() wrapper) */
  color: string;
  /** Optional foreground — if not provided, will be auto-calculated */
  foreground?: string;
}

export interface ThemeSemanticOverrides {
  light?: {
    accentForeground?: string;
    destructive?: SemanticColorOverride;
    success?: SemanticColorOverride;
    warning?: SemanticColorOverride;
  };
  dark?: {
    accentForeground?: string;
    destructive?: SemanticColorOverride;
    success?: SemanticColorOverride;
    warning?: SemanticColorOverride;
  };
}

// ── Theme Values Type ────────────────────────────────────────────────────────

export interface ThemeValues {
  hue: number;
  chroma: number;
  lightness: number;
  grayChroma: number;
  font: string;
  radius: RadiusId;
  semanticOverrides?: ThemeSemanticOverrides;
}

// ── Default Values ───────────────────────────────────────────────────────────

export const defaultThemeValues: ThemeValues = {
  hue: 253.83,
  chroma: 0.195,
  lightness: 0.6204,
  grayChroma: 0.0015,
  font: "geist",
  radius: "medium",
};

// ── Theme Presets ────────────────────────────────────────────────────────────

export const skyThemeValues: ThemeValues = {
  hue: 225,
  chroma: 0.16,
  lightness: 0.78,
  grayChroma: 0.0015,
  font: "geist",
  radius: "medium",
};

export const lavenderThemeValues: ThemeValues = {
  hue: 305,
  chroma: 0.13,
  lightness: 0.77,
  grayChroma: 0.0015,
  font: "geist",
  radius: "medium",
};

export const mintThemeValues: ThemeValues = {
  hue: 155,
  chroma: 0.12,
  lightness: 0.82,
  grayChroma: 0.0015,
  font: "geist",
  radius: "medium",
};

export const netflixThemeValues: ThemeValues = {
  hue: 27.99,
  chroma: 0.2349,
  lightness: 0.5814,
  grayChroma: 0,
  font: "geist",
  radius: "extra-small",
  semanticOverrides: {
    light: {
      destructive: { color: "48.23% 0.1938 27.64" },
      success: { color: "51.48% 0.1337 146.82" },
      warning: { color: "56.10% 0.1166 78.94" },
    },
    dark: {
      destructive: { color: "49.64% 0.1994 28.56" },
      success: { color: "76.77% 0.1899 148.10" },
      warning: { color: "82.39% 0.1530 74.60" },
    },
  },
};

export const uberThemeValues: ThemeValues = {
  hue: 0,
  chroma: 0,
  lightness: 0,
  grayChroma: 0,
  font: "geist",
  radius: "small",
  semanticOverrides: {
    light: {
      destructive: { color: "57.30% 0.2249 21.97" },
      success: { color: "62.77% 0.1604 153.06" },
      warning: { color: "84.46% 0.1525 80.60" },
    },
    dark: {
      destructive: { color: "70.44% 0.1872 23.19" },
      success: { color: "65.14% 0.1321 156.22" },
      warning: { color: "88.03% 0.1348 86.06" },
    },
  },
};

export const spotifyThemeValues: ThemeValues = {
  hue: 148.67,
  chroma: 0.2124,
  lightness: 0.7697,
  grayChroma: 0.002,
  font: "geist",
  radius: "medium",
  semanticOverrides: {
    light: {
      destructive: { color: "55.09% 0.2166 25.29" },
      success: { color: "60.72% 0.1647 149.02" },
      warning: { color: "69.72% 0.1687 54.22" },
    },
    dark: {
      destructive: { color: "59.31% 0.2338 25.42" },
      success: { color: "76.97% 0.2124 148.67" },
      warning: { color: "79.21% 0.1626 67.42" },
    },
  },
};

export const coinbaseThemeValues: ThemeValues = {
  hue: 262.87,
  chroma: 0.2628,
  lightness: 0.5282,
  grayChroma: 0.002,
  font: "geist",
  radius: "medium",
  semanticOverrides: {
    light: {
      destructive: { color: "55.07% 0.2062 24.00" },
      success: { color: "54.38% 0.1268 157.17" },
      warning: { color: "80.95% 0.1119 61.69" },
    },
    dark: {
      destructive: { color: "65.45% 0.2145 22.31" },
      success: { color: "75.74% 0.1806 156.93" },
      warning: { color: "80.95% 0.1119 61.69" },
    },
  },
};

export const airbnbThemeValues: ThemeValues = {
  hue: 17.07,
  chroma: 0.2309,
  lightness: 0.6579,
  grayChroma: 0,
  font: "geist",
  radius: "medium",

  semanticOverrides: {
    light: {
      accentForeground: "99.11% 0 0",
      destructive: { color: "53.92% 0.1816 33.72", foreground: "99.11% 0 0" },
      success: { color: "55.73% 0.0947 199.48", foreground: "99.11% 0 0" },
      warning: { color: "69.04% 0.1972 38.75", foreground: "99.11% 0 0" },
    },
    dark: {
      accentForeground: "99.11% 0 0",
      destructive: { color: "53.92% 0.1816 33.72", foreground: "99.11% 0 0" },
      success: { color: "65.20% 0.1149 185.07", foreground: "99.11% 0 0" },
      warning: { color: "81.97% 0.1706 78.47" },
    },
  },
};

export const discordThemeValues: ThemeValues = {
  hue: 273.85,
  chroma: 0.2091,
  lightness: 0.5774,
  grayChroma: 0.01,
  font: "geist",
  radius: "small",

  semanticOverrides: {
    light: {
      destructive: { color: "58.84% 0.1993 24.39" },
      success: { color: "53.20% 0.1238 151.57" },
      warning: { color: "92.18% 0.1571 99.87" },
    },
    dark: {
      destructive: { color: "63.18% 0.2075 24.57" },
      success: { color: "85.48% 0.1967 150.16" },
      warning: { color: "92.18% 0.1571 99.87" },
    },
  },
};

export const rabbitThemeValues: ThemeValues = {
  hue: 36.66,
  chroma: 0.2232,
  lightness: 0.6678,
  grayChroma: 0.01,
  font: "geist",
  radius: "medium",

  semanticOverrides: {
    light: {
      destructive: { color: "62.91% 0.2565 29.09" },
      success: { color: "71.13% 0.2043 140.81" },
    },
    dark: {
      destructive: { color: "62.91% 0.2565 29.09" },
      success: { color: "71.13% 0.2043 140.81" },
    },
  },
};

// ── Theme Registry ───────────────────────────────────────────────────────────

export const themeIds = [
  "default",
  "sky",
  "lavender",
  "mint",
  "netflix",
  "uber",
  "spotify",
  "coinbase",
  "airbnb",
  "discord",
  "rabbit",
] as const;

export type ThemeId = (typeof themeIds)[number];

export const themeValuesById: Record<ThemeId, ThemeValues> = {
  default: defaultThemeValues,
  sky: skyThemeValues,
  lavender: lavenderThemeValues,
  mint: mintThemeValues,
  netflix: netflixThemeValues,
  uber: uberThemeValues,
  spotify: spotifyThemeValues,
  coinbase: coinbaseThemeValues,
  airbnb: airbnbThemeValues,
  discord: discordThemeValues,
  rabbit: rabbitThemeValues,
};

export const themeLabels: Record<ThemeId, string> = {
  default: "Default",
  sky: "Sky",
  lavender: "Lavender",
  mint: "Mint",
  netflix: "Netflix",
  uber: "Uber",
  spotify: "Spotify",
  coinbase: "Coinbase",
  airbnb: "Airbnb",
  discord: "Discord",
  rabbit: "Rabbit",
};

/** Keys compared to detect a matching preset theme */
const numericComparisonKeys = [
  "hue",
  "chroma",
  "lightness",
  "grayChroma",
] as const;
const stringComparisonKeys = ["radius", "font"] as const;

/**
 * Find which predefined theme matches the current variable values.
 * Compares all 7 theme properties. Returns undefined if no theme matches (custom theme).
 */
export function findMatchingTheme(current: {
  hue: number;
  chroma: number;
  lightness: number;
  grayChroma: number;
  radius?: string;
  font?: string;
}): ThemeId | undefined {
  for (const id of themeIds) {
    const theme = themeValuesById[id];
    const numericMatch = numericComparisonKeys.every((key) => {
      return Math.abs(current[key] - theme[key]) < 0.0001;
    });
    if (!numericMatch) continue;

    // If string keys are provided, also compare them
    const stringMatch = stringComparisonKeys.every((key) => {
      if (current[key] === undefined) return true; // Skip if not provided
      return current[key] === theme[key];
    });
    if (stringMatch) return id;
  }
  return undefined;
}
