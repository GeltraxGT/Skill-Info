import { radiusOptions, type RadiusId } from "@/app/themes/constants";

/** Convert rem CSS value to px (1rem = 16px). */
function remToPx(rem: string): number {
  if (rem === "0") return 0;
  return parseFloat(rem) * 16;
}

/** Radius ID → px value for Y.Doc storage. */
export function radiusIdToPx(id: RadiusId): number {
  const opt = radiusOptions.find((r) => r.id === id);
  return opt ? remToPx(opt.cssValue) : 8; // default medium = 0.5rem = 8px
}

/** Px value → closest RadiusId. */
export function pxToRadiusId(px: number): RadiusId {
  let closest: RadiusId = "medium";
  let minDiff = Infinity;
  for (const opt of radiusOptions) {
    const diff = Math.abs(remToPx(opt.cssValue) - px);
    if (diff < minDiff) {
      minDiff = diff;
      closest = opt.id;
    }
  }
  return closest;
}
