/**
 * OKLCH ↔ Hex color conversion utilities.
 *
 * Pure functions — no React or @opentui imports — safe for Node/vitest.
 *
 * Uses simplified sRGB approximation. Not perceptually perfect, but
 * good enough for terminal color preview swatches.
 */

// ---------------------------------------------------------------------------
// OKLCH → Linear sRGB (via OKLab)
// ---------------------------------------------------------------------------

/**
 * Convert OKLCH (L: 0–1, C: 0–0.4, H: 0–360) to a hex string like "#ff00aa".
 *
 * L is perceptual lightness (0 = black, 1 = white).
 * C is chroma (saturation distance). H is hue angle in degrees.
 */
export function oklchToHex(l: number, c: number, h: number): string {
  // Convert LCH → Lab
  const hRad = (h * Math.PI) / 180;
  const a = c * Math.cos(hRad);
  const b = c * Math.sin(hRad);

  // OKLab → linear sRGB (approximate via cube-root inverse)
  const l_ = l + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = l - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = l - 0.0894841775 * a - 1.291485548 * b;

  const ll = l_ * l_ * l_;
  const mm = m_ * m_ * m_;
  const ss = s_ * s_ * s_;

  // Linear sRGB from OKLab
  let r = +4.0767416621 * ll - 3.3077115913 * mm + 0.2309699292 * ss;
  let g = -1.2684380046 * ll + 2.6097574011 * mm - 0.3413193965 * ss;
  let bl = -0.0041960863 * ll - 0.7034186147 * mm + 1.707614701 * ss;

  // Linear → sRGB gamma
  r = linearToSrgb(r);
  g = linearToSrgb(g);
  bl = linearToSrgb(bl);

  // Clamp and convert to hex
  const toHex = (v: number) => {
    const clamped = Math.max(0, Math.min(1, v));
    const byte = Math.round(clamped * 255);
    return byte.toString(16).padStart(2, "0");
  };

  return `#${toHex(r)}${toHex(g)}${toHex(bl)}`;
}

/**
 * Convert a hex string like "#ff00aa" or "#f0a" to OKLCH { l, c, h }.
 *
 * Returns L in 0–1, C in 0–0.4, H in 0–360.
 */
export function hexToOklch(hex: string): { l: number; c: number; h: number } {
  // Normalize hex
  let h = hex.replace("#", "");
  if (h.length === 3) {
    h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  }

  const ri = parseInt(h.slice(0, 2), 16) / 255;
  const gi = parseInt(h.slice(2, 4), 16) / 255;
  const bi = parseInt(h.slice(4, 6), 16) / 255;

  // sRGB → linear
  const r = srgbToLinear(ri);
  const g = srgbToLinear(gi);
  const b = srgbToLinear(bi);

  // Linear sRGB → OKLab
  const ll = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
  const mm = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
  const ss = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b;

  const l_ = Math.cbrt(ll);
  const m_ = Math.cbrt(mm);
  const s_ = Math.cbrt(ss);

  const L = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_;
  const a = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_;
  const bLab = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_;

  const C = Math.sqrt(a * a + bLab * bLab);
  let H = (Math.atan2(bLab, a) * 180) / Math.PI;
  if (H < 0) H += 360;

  return { l: L, c: C, h: H };
}

// ---------------------------------------------------------------------------
// Gamma helpers
// ---------------------------------------------------------------------------

function linearToSrgb(c: number): number {
  if (c <= 0.0031308) return 12.92 * c;
  return 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
}

function srgbToLinear(c: number): number {
  if (c <= 0.04045) return c / 12.92;
  return Math.pow((c + 0.055) / 1.055, 2.4);
}
