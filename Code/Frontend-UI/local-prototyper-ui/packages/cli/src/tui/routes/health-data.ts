// ---------------------------------------------------------------------------
// Pure data and helpers for the health screen — no React / @opentui imports
// so these can be tested in plain Node/vitest without renderer dependencies.
// ---------------------------------------------------------------------------

import { CATEGORIES, type Check, type CheckCategory } from "../../doctor.js";
import type { ThemeColors } from "../context/theme.js";

// Re-export CATEGORIES for consumers
export { CATEGORIES } from "../../doctor.js";

/**
 * Group an array of checks by their category field.
 * Returns a Map keyed by category, in the order they appear in CATEGORIES.
 */
export function categorizeChecks(checks: Check[]): Map<CheckCategory, Check[]> {
  const map = new Map<CheckCategory, Check[]>();
  for (const cat of CATEGORIES) {
    const items = checks.filter((c) => c.category === cat);
    if (items.length > 0) {
      map.set(cat, items);
    }
  }
  return map;
}

/**
 * Compute summary counts from a checks array.
 */
export function computeSummary(checks: Check[]): {
  pass: number;
  warn: number;
  fail: number;
} {
  let pass = 0;
  let warn = 0;
  let fail = 0;
  for (const c of checks) {
    if (c.status === "pass") pass++;
    else if (c.status === "warn") warn++;
    else if (c.status === "fail") fail++;
    // "info" is not counted
  }
  return { pass, warn, fail };
}

/**
 * Return the appropriate status icon for a check status.
 */
export function getCheckIcon(status: Check["status"]): string {
  switch (status) {
    case "pass":
      return "\u2713"; // ✓
    case "warn":
      return "\u26A0"; // ⚠
    case "fail":
      return "\u2717"; // ✗
    case "info":
      return "\u2139"; // ℹ
  }
}

/**
 * Return the appropriate color (hex) for a check status.
 */
export function getStatusColor(
  status: Check["status"],
  colors: ThemeColors,
): string {
  switch (status) {
    case "pass":
      return colors.success;
    case "warn":
      return colors.warning;
    case "fail":
      return colors.error;
    case "info":
      return colors.info;
  }
}
