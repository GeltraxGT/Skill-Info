/* ============================================================
 * color-utils — OKLCH-native color conversion & gamut mapping
 * ============================================================
 * Pure math, no React.
 * All internal state uses OKLCH { l, c, h, a }.
 * Provides parsing from CSS strings and formatting to hex/oklch/rgb/hsl.
 * ============================================================ */

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface OklchColor {
  l: number; // 0 – 1   (lightness)
  c: number; // 0 – 0.4 (chroma)
  h: number; // 0 – 360 (hue, degrees)
  a: number; // 0 – 1   (alpha)
}

export type ColorFormat = "hex" | "oklch" | "rgb" | "hsl";

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const DEG = Math.PI / 180;
const MAX_CHROMA = 0.4;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

export function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

function round(v: number, d: number): number {
  const f = 10 ** d;
  return Math.round(v * f) / f;
}

// ---------------------------------------------------------------------------
// OKLCH ↔ OKLab
// ---------------------------------------------------------------------------

function oklchToOklab(l: number, c: number, h: number) {
  const hRad = h * DEG;
  return { L: l, a: c * Math.cos(hRad), b: c * Math.sin(hRad) };
}

function oklabToOklch(L: number, a: number, b: number) {
  const c = Math.sqrt(a * a + b * b);
  let h = Math.atan2(b, a) / DEG;
  if (h < 0) h += 360;
  return { l: L, c, h };
}

// ---------------------------------------------------------------------------
// OKLab ↔ Linear sRGB
// ---------------------------------------------------------------------------

function oklabToLinearRgb(L: number, a: number, b: number) {
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;

  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;

  return {
    r: +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    g: -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    b: -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  };
}

function linearRgbToOklab(r: number, g: number, b: number) {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);

  return {
    L: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    a: 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    b: 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  };
}

// ---------------------------------------------------------------------------
// Linear sRGB ↔ sRGB (gamma)
// ---------------------------------------------------------------------------

function linearToSrgb(c: number): number {
  return c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
}

function srgbToLinear(c: number): number {
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

// ---------------------------------------------------------------------------
// OKLCH → sRGB (clamped 0-255)
// ---------------------------------------------------------------------------

export function oklchToRgb(
  l: number,
  c: number,
  h: number,
): [number, number, number] {
  const lab = oklchToOklab(l, c, h);
  const lin = oklabToLinearRgb(lab.L, lab.a, lab.b);
  return [
    clamp(Math.round(linearToSrgb(lin.r) * 255), 0, 255),
    clamp(Math.round(linearToSrgb(lin.g) * 255), 0, 255),
    clamp(Math.round(linearToSrgb(lin.b) * 255), 0, 255),
  ];
}

// ---------------------------------------------------------------------------
// sRGB → OKLCH
// ---------------------------------------------------------------------------

export function rgbToOklch(
  r: number,
  g: number,
  b: number,
): { l: number; c: number; h: number } {
  const lr = srgbToLinear(r / 255);
  const lg = srgbToLinear(g / 255);
  const lb = srgbToLinear(b / 255);
  const lab = linearRgbToOklab(lr, lg, lb);
  return oklabToOklch(lab.L, lab.a, lab.b);
}

// ---------------------------------------------------------------------------
// Gamut check — is (l, c, h) within sRGB?
// ---------------------------------------------------------------------------

export function isInGamut(l: number, c: number, h: number): boolean {
  const lab = oklchToOklab(l, c, h);
  const lin = oklabToLinearRgb(lab.L, lab.a, lab.b);
  const eps = 0.001;
  return (
    lin.r >= -eps &&
    lin.r <= 1 + eps &&
    lin.g >= -eps &&
    lin.g <= 1 + eps &&
    lin.b >= -eps &&
    lin.b <= 1 + eps
  );
}

// ---------------------------------------------------------------------------
// Gamut mapping — reduce chroma until in gamut (binary search)
// ---------------------------------------------------------------------------

export function gamutMapChroma(l: number, c: number, h: number): number {
  if (isInGamut(l, c, h)) return c;
  let lo = 0;
  let hi = c;
  while (hi - lo > 0.001) {
    const mid = (lo + hi) / 2;
    if (isInGamut(l, mid, h)) lo = mid;
    else hi = mid;
  }
  return lo;
}

// ---------------------------------------------------------------------------
// Max chroma for a given (l, h) — for area rendering
// ---------------------------------------------------------------------------

export function maxChromaForLH(l: number, h: number): number {
  let lo = 0;
  let hi = MAX_CHROMA;
  while (hi - lo > 0.001) {
    const mid = (lo + hi) / 2;
    if (isInGamut(l, mid, h)) lo = mid;
    else hi = mid;
  }
  return lo;
}

// ---------------------------------------------------------------------------
// Hex parsing & formatting
// ---------------------------------------------------------------------------

export function hexToRgb(hex: string): [number, number, number, number] {
  hex = hex.replace(/^#/, "");
  if (hex.length === 3 || hex.length === 4) {
    hex = hex
      .split("")
      .map((c) => c + c)
      .join("");
  }
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  const a = hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1;
  return [r, g, b, a];
}

export function rgbToHex(r: number, g: number, b: number, a?: number): string {
  const hex = [r, g, b]
    .map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, "0"))
    .join("");
  if (a !== undefined && a < 1) {
    return `#${hex}${clamp(Math.round(a * 255), 0, 255)
      .toString(16)
      .padStart(2, "0")}`;
  }
  return `#${hex}`;
}

// ---------------------------------------------------------------------------
// Parse any CSS color string → OklchColor
// ---------------------------------------------------------------------------

export function parseColor(input: string): OklchColor | null {
  const s = input.trim().toLowerCase();

  // hex: #rgb, #rgba, #rrggbb, #rrggbbaa
  if (s.startsWith("#")) {
    const [r, g, b, a] = hexToRgb(s);
    if (isNaN(r) || isNaN(g) || isNaN(b)) return null;
    const oklch = rgbToOklch(r, g, b);
    return { l: oklch.l, c: oklch.c, h: oklch.h, a };
  }

  // oklch(l% c h) or oklch(l% c h / a)
  const oklchMatch = s.match(
    /oklch\(\s*([\d.]+)%?\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+%?))?\s*\)/,
  );
  if (oklchMatch) {
    let l = parseFloat(oklchMatch[1]);
    if (l > 1) l /= 100; // handle percentage
    const c = parseFloat(oklchMatch[2]);
    const h = parseFloat(oklchMatch[3]);
    let a = 1;
    if (oklchMatch[4]) {
      a = oklchMatch[4].endsWith("%")
        ? parseFloat(oklchMatch[4]) / 100
        : parseFloat(oklchMatch[4]);
    }
    return { l, c, h, a };
  }

  // rgb(r, g, b) or rgb(r g b) or rgba(r, g, b, a)
  const rgbMatch = s.match(
    /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+%?))?\s*\)/,
  );
  if (rgbMatch) {
    const r = parseFloat(rgbMatch[1]);
    const g = parseFloat(rgbMatch[2]);
    const b = parseFloat(rgbMatch[3]);
    let a = 1;
    if (rgbMatch[4]) {
      a = rgbMatch[4].endsWith("%")
        ? parseFloat(rgbMatch[4]) / 100
        : parseFloat(rgbMatch[4]);
    }
    const oklch = rgbToOklch(r, g, b);
    return { l: oklch.l, c: oklch.c, h: oklch.h, a };
  }

  // hsl(h, s%, l%) or hsla(h, s%, l%, a)
  const hslMatch = s.match(
    /hsla?\(\s*([\d.]+)[,\s]+([\d.]+)%[,\s]+([\d.]+)%(?:[,\s/]+([\d.]+%?))?\s*\)/,
  );
  if (hslMatch) {
    const [r, g, b] = hslToRgb(
      parseFloat(hslMatch[1]),
      parseFloat(hslMatch[2]),
      parseFloat(hslMatch[3]),
    );
    let a = 1;
    if (hslMatch[4]) {
      a = hslMatch[4].endsWith("%")
        ? parseFloat(hslMatch[4]) / 100
        : parseFloat(hslMatch[4]);
    }
    const oklch = rgbToOklch(r, g, b);
    return { l: oklch.l, c: oklch.c, h: oklch.h, a };
  }

  // Named colors — small subset for common use
  const named: Record<string, string> = {
    white: "#ffffff",
    black: "#000000",
    red: "#ff0000",
    green: "#008000",
    blue: "#0000ff",
    yellow: "#ffff00",
    cyan: "#00ffff",
    magenta: "#ff00ff",
    orange: "#ffa500",
    transparent: "#00000000",
  };
  if (named[s]) return parseColor(named[s]);

  return null;
}

// ---------------------------------------------------------------------------
// HSL ↔ RGB helpers
// ---------------------------------------------------------------------------

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  s /= 100;
  l /= 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0,
    g = 0,
    b = 0;
  if (h < 60) {
    r = c;
    g = x;
  } else if (h < 120) {
    r = x;
    g = c;
  } else if (h < 180) {
    g = c;
    b = x;
  } else if (h < 240) {
    g = x;
    b = c;
  } else if (h < 300) {
    r = x;
    b = c;
  } else {
    r = c;
    b = x;
  }
  return [
    Math.round((r + m) * 255),
    Math.round((g + m) * 255),
    Math.round((b + m) * 255),
  ];
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l * 100];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
  else if (max === g) h = ((b - r) / d + 2) / 6;
  else h = ((r - g) / d + 4) / 6;
  return [h * 360, s * 100, l * 100];
}

// ---------------------------------------------------------------------------
// Format OklchColor → CSS string
// ---------------------------------------------------------------------------

export function formatColor(color: OklchColor, format: ColorFormat): string {
  const hasAlpha = color.a < 1;

  switch (format) {
    case "hex": {
      const [r, g, b] = oklchToRgb(color.l, color.c, color.h);
      return rgbToHex(r, g, b, hasAlpha ? color.a : undefined);
    }
    case "oklch": {
      const l = round(color.l * 100, 1);
      const c = round(color.c, 3);
      const h = round(color.h, 1);
      return hasAlpha
        ? `oklch(${l}% ${c} ${h} / ${round(color.a, 2)})`
        : `oklch(${l}% ${c} ${h})`;
    }
    case "rgb": {
      const [r, g, b] = oklchToRgb(color.l, color.c, color.h);
      return hasAlpha
        ? `rgba(${r}, ${g}, ${b}, ${round(color.a, 2)})`
        : `rgb(${r}, ${g}, ${b})`;
    }
    case "hsl": {
      const [r, g, b] = oklchToRgb(color.l, color.c, color.h);
      const [h, s, l] = rgbToHsl(r, g, b);
      return hasAlpha
        ? `hsla(${round(h, 0)}, ${round(s, 1)}%, ${round(l, 1)}%, ${round(color.a, 2)})`
        : `hsl(${round(h, 0)}, ${round(s, 1)}%, ${round(l, 1)}%)`;
    }
  }
}

// ---------------------------------------------------------------------------
// Render a 2D area gradient (lightness × chroma) for a given hue
// Returns ImageData to draw onto a canvas
// ---------------------------------------------------------------------------

export function renderAreaGradient(
  width: number,
  height: number,
  hue: number,
): ImageData {
  const data = new ImageData(width, height);
  const buf = data.data;

  for (let y = 0; y < height; y++) {
    const l = 1 - y / (height - 1); // top = 1 (light), bottom = 0 (dark)
    for (let x = 0; x < width; x++) {
      const c = (x / (width - 1)) * MAX_CHROMA;
      const [r, g, b] = oklchToRgb(l, c, hue);
      const idx = (y * width + x) * 4;
      buf[idx] = r;
      buf[idx + 1] = g;
      buf[idx + 2] = b;
      buf[idx + 3] = 255;
    }
  }

  return data;
}
