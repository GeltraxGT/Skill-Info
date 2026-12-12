/**
 * Natural-language keyword parser for theme descriptions.
 * Extracts hue, chroma, grayChroma, radius, font, and preset from
 * plain-English descriptions like "vibrant purple with pill shapes".
 *
 * This is keyword-based — no LLM needed. Claude already provides intent;
 * this module just maps words to concrete ThemeParams values.
 */

export interface ParsedTheme {
  hue?: number;
  chroma?: number;
  grayChroma?: number;
  radius?: number;
  font?: string;
  preset?: string;
}

// Color keywords -> hue values
const COLOR_MAP: Record<string, number> = {
  red: 25,
  orange: 50,
  amber: 65,
  yellow: 85,
  lime: 125,
  green: 145,
  emerald: 160,
  teal: 175,
  cyan: 195,
  sky: 220,
  blue: 240,
  indigo: 260,
  violet: 280,
  purple: 290,
  fuchsia: 310,
  pink: 340,
  rose: 355,
  // Descriptive
  warm: 40, // warm orange-amber
  cool: 230, // cool blue
  earthy: 60, // earthy amber-yellow
  corporate: 240, // corporate blue
  sunset: 30, // sunset orange
  ocean: 210, // ocean blue-cyan
  forest: 150, // forest green
  lavender: 275, // lavender purple
  coral: 20, // coral red-orange
  mint: 165, // mint green
  slate: 240, // slate blue-gray
  burgundy: 10, // deep red
  gold: 75, // golden yellow
  navy: 250, // navy blue
  olive: 110, // olive green
};

// Intensity modifiers -> chroma multipliers
const INTENSITY_MAP: Record<string, number> = {
  muted: 0.5,
  soft: 0.6,
  pastel: 0.4,
  subtle: 0.5,
  vibrant: 1.5,
  bold: 1.3,
  vivid: 1.6,
  saturated: 1.4,
  bright: 1.2,
  deep: 1.1,
  rich: 1.2,
};

// Roundness keywords -> radius px
const ROUNDNESS_MAP: Record<string, number> = {
  sharp: 0,
  square: 0,
  angular: 2,
  subtle: 4,
  slightly: 6,
  rounded: 8,
  round: 12,
  pill: 16,
  circular: 9999,
};

// Gray tone keywords
const GRAY_TONE_MAP: Record<string, number> = {
  "warm gray": 0.015,
  "warm neutral": 0.015,
  "cool gray": 0.005,
  "cool neutral": 0.005,
  neutral: 0.008,
};

export function parseNaturalLanguage(description: string): ParsedTheme {
  const lower = description.toLowerCase().trim();
  const result: ParsedTheme = {};
  const baseChroma = 0.12; // default chroma before modifiers

  // Check preset names first
  const presetNames = ["default", "warm", "mono", "vibrant", "minimal"];
  for (const preset of presetNames) {
    if (lower.includes(preset)) {
      result.preset = preset;
    }
  }

  // Check gray tone (multi-word, check longest match first)
  const grayToneEntries = Object.entries(GRAY_TONE_MAP).sort(
    (a, b) => b[0].length - a[0].length,
  );
  for (const [keyword, value] of grayToneEntries) {
    if (lower.includes(keyword)) {
      result.grayChroma = value;
      break;
    }
  }

  // Check monochrome special case
  if (lower.includes("monochrome") || lower.includes("mono")) {
    result.chroma = 0.005;
    result.grayChroma = 0.003;
  }

  // Check color keywords
  for (const [keyword, hue] of Object.entries(COLOR_MAP)) {
    if (lower.includes(keyword)) {
      result.hue = hue;
      break; // use first match
    }
  }

  // Check intensity modifiers
  let chromaMultiplier = 1.0;
  for (const [keyword, multiplier] of Object.entries(INTENSITY_MAP)) {
    if (lower.includes(keyword)) {
      chromaMultiplier = multiplier;
      break;
    }
  }
  // Only set chroma if we found a color or intensity keyword
  if (result.hue !== undefined && result.chroma === undefined) {
    result.chroma = baseChroma * chromaMultiplier;
  } else if (result.chroma !== undefined) {
    // Monochrome case — don't override with multiplier
  } else if (chromaMultiplier !== 1.0) {
    // Intensity without color — just set chroma
    result.chroma = baseChroma * chromaMultiplier;
  }

  // Check roundness keywords
  for (const [keyword, radius] of Object.entries(ROUNDNESS_MAP)) {
    if (lower.includes(keyword)) {
      result.radius = radius;
      break;
    }
  }

  return result;
}
