/**
 * Pure helper functions for TUI views.
 *
 * These are runtime-agnostic — no @opentui imports — so they can be
 * tested under both Node (vitest) and Bun.
 */

import type { CheckCategory } from "../doctor.js";
import { CATEGORIES as DOCTOR_CATEGORIES_IMPORTED } from "../doctor.js";

// ---------------------------------------------------------------------------
// Shared types
// ---------------------------------------------------------------------------

export interface ComponentInfo {
  name: string;
  description?: string;
  category?: string;
  installed?: boolean;
  registryDependencies?: string[];
  events?: string[];
  props?: Array<{ name: string; type: string; optional?: boolean }>;
  importPath?: string;
  variants?: Record<string, string[]>;
}

export type CheckStatus = "pass" | "warn" | "fail" | "info";
export type { CheckCategory } from "../doctor.js";

export interface HealthCheck {
  name: string;
  category: CheckCategory;
  status: CheckStatus;
  message: string;
  fix?: string;
}

// ---------------------------------------------------------------------------
// Browse helpers
// ---------------------------------------------------------------------------

/** Group components by category, sorted by name within each group. */
export function groupByCategory<
  T extends Pick<ComponentInfo, "name" | "category">,
>(components: T[]): Map<string, T[]> {
  const groups = new Map<string, T[]>();
  for (const c of components) {
    const cat = c.category || "Other";
    if (!groups.has(cat)) groups.set(cat, []);
    groups.get(cat)!.push(c);
  }
  for (const [, items] of groups) {
    items.sort((a, b) => a.name.localeCompare(b.name));
  }
  return groups;
}

/** Compute transitive registry dependencies for a component. */
export function computeDepsForComponent(
  name: string,
  componentMap: Map<
    string,
    Pick<ComponentInfo, "name" | "registryDependencies">
  >,
): string[] {
  const result: string[] = [];
  const visited = new Set<string>();
  const queue = [...(componentMap.get(name)?.registryDependencies ?? [])];

  while (queue.length > 0) {
    const dep = queue.shift()!;
    if (visited.has(dep) || dep === name) continue;
    visited.add(dep);
    result.push(dep);
    const entry = componentMap.get(dep);
    if (entry?.registryDependencies) {
      queue.push(...entry.registryDependencies);
    }
  }

  return result;
}

/** Filter components by name or description substring (case-insensitive). */
export function filterComponents<
  T extends Pick<ComponentInfo, "name" | "description">,
>(components: T[], query: string): T[] {
  if (!query) return components;
  const q = query.toLowerCase();
  return components.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      (c.description && c.description.toLowerCase().includes(q)),
  );
}

/** Build the detail text for a component. */
export function buildDetailText(
  item: ComponentInfo,
  componentMap?: Map<
    string,
    Pick<ComponentInfo, "name" | "registryDependencies">
  >,
): string {
  const lines: string[] = [];

  // Title — PascalCase from kebab-case
  const title = item.name
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join("");
  lines.push(title);
  lines.push("\u2550".repeat(title.length));
  lines.push("");

  // Description
  if (item.description) {
    lines.push(item.description);
    lines.push("");
  }

  // Status
  lines.push(`Status: ${item.installed ? "Installed" : "Not installed"}`);
  lines.push("");

  // Variants
  if (item.variants && Object.keys(item.variants).length > 0) {
    lines.push("Variants:");
    for (const [name, values] of Object.entries(item.variants)) {
      lines.push(`  ${name}: ${values.join(" | ")}`);
    }
    lines.push("");
  }

  // Props
  if (item.props && item.props.length > 0) {
    lines.push("Props:");
    for (const prop of item.props) {
      const opt = prop.optional ? "?" : "";
      lines.push(`  ${prop.name}${opt}: ${prop.type}`);
    }
    lines.push("");
  }

  // Events
  if (item.events && item.events.length > 0) {
    lines.push(`Events: ${item.events.join(", ")}`);
    lines.push("");
  }

  // Dependencies
  const deps = componentMap
    ? computeDepsForComponent(item.name, componentMap)
    : item.registryDependencies;
  if (deps && deps.length > 0) {
    lines.push(`Dependencies: ${deps.join(", ")}`);
    lines.push("");
  }

  // Import
  if (item.importPath) {
    lines.push(`Import: ${item.importPath}`);
    lines.push("");
  }

  // Help
  lines.push("\u2500".repeat(30));
  lines.push("i/Enter  Install   d  Docs   q  Quit");

  return lines.join("\n");
}

// ---------------------------------------------------------------------------
// Doctor helpers
// ---------------------------------------------------------------------------

/** Group checks by category, preserving category order. */
export function categorizeChecks(
  checks: HealthCheck[],
): Map<CheckCategory, HealthCheck[]> {
  const map = new Map<CheckCategory, HealthCheck[]>();
  for (const cat of DOCTOR_CATEGORIES_IMPORTED) {
    const items = checks.filter((c) => c.category === cat);
    if (items.length > 0) {
      map.set(cat, items);
    }
  }
  return map;
}

/** Compute summary counts from checks. */
export function computeSummary(checks: HealthCheck[]) {
  const total = checks.filter((c) => c.status !== "info").length;
  const passed = checks.filter((c) => c.status === "pass").length;
  const warnings = checks.filter((c) => c.status === "warn").length;
  const failures = checks.filter((c) => c.status === "fail").length;
  return { total, passed, warnings, failures };
}

// ---------------------------------------------------------------------------
// Browse detail tab helpers
// ---------------------------------------------------------------------------

/** Convert kebab-case to PascalCase. */
export function pascalCase(str: string): string {
  return str
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join("");
}

export type DetailTab = "overview" | "props" | "code" | "docs";

export const DETAIL_TABS: DetailTab[] = ["overview", "props", "code", "docs"];

export function nextTab(current: DetailTab): DetailTab {
  const idx = DETAIL_TABS.indexOf(current);
  return DETAIL_TABS[(idx + 1) % DETAIL_TABS.length];
}

// ---------------------------------------------------------------------------
// Route definitions
// ---------------------------------------------------------------------------

export type Route =
  | "create"
  | "browse"
  | "health"
  | "theme"
  | "compose"
  | "settings";

export const ROUTES: { key: Route; label: string; shortcut: string }[] = [
  { key: "create", label: "Create", shortcut: "6" },
  { key: "browse", label: "Browse", shortcut: "2" },
  { key: "health", label: "Health", shortcut: "3" },
  { key: "theme", label: "Theme", shortcut: "4" },
  { key: "compose", label: "Compose", shortcut: "5" },
  { key: "settings", label: "Settings", shortcut: "7" },
];
