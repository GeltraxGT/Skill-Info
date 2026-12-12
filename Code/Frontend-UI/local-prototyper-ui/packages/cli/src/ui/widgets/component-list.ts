import { terminalWidth } from "../renderer.js";
import { theme, color, visibleLength } from "../theme.js";

export interface ComponentListItem {
  name: string;
  description: string;
  category: string;
  installed?: boolean;
}

export interface ComponentListOptions {
  /** Group components by category with section headers. Default: true */
  grouped?: boolean;
}

/** Render a formatted component list, optionally grouped by category. */
export function renderComponentList(
  components: ComponentListItem[],
  options: ComponentListOptions = {},
): string {
  const grouped = options.grouped ?? true;

  if (!grouped || components.every((c) => !c.category)) {
    return renderFlat(components);
  }

  return renderGrouped(components);
}

function renderFlat(components: ComponentListItem[]): string {
  const maxName = Math.max(...components.map((c) => c.name.length), 0);
  const lines: string[] = [];

  for (const c of components) {
    lines.push(formatItem(c, maxName));
  }

  return lines.join("\n");
}

function renderGrouped(components: ComponentListItem[]): string {
  const width = Math.min(terminalWidth() - 2, 72);
  const groups = new Map<string, ComponentListItem[]>();

  for (const c of components) {
    const cat = c.category || "Other";
    if (!groups.has(cat)) groups.set(cat, []);
    groups.get(cat)!.push(c);
  }

  const lines: string[] = [];
  let first = true;

  for (const [category, items] of groups) {
    if (!first) lines.push(""); // blank line between groups
    first = false;

    // Section header with divider line
    const headerText = ` ${category} `;
    const remaining = Math.max(0, width - visibleLength(headerText) - 2);
    const divider =
      color(theme.box.h.repeat(2), theme.muted) +
      color(headerText, theme.bold) +
      color(theme.box.h.repeat(remaining), theme.muted);
    lines.push(divider);

    const maxName = Math.max(...items.map((i) => i.name.length), 0);
    for (const item of items) {
      lines.push(formatItem(item, maxName));
    }
  }

  return lines.join("\n");
}

function formatItem(c: ComponentListItem, maxName: number): string {
  const width = Math.min(terminalWidth() - 2, 72);
  const indicator = c.installed
    ? color(theme.icons.pass, theme.success)
    : color("○", theme.muted);

  const name = color(c.name.padEnd(maxName), theme.bold);

  // Truncate description to fit
  const prefixLen = 3 + maxName + 3; // " ✓ name   "
  const maxDesc = Math.max(0, width - prefixLen);
  let desc = c.description || "";
  if (desc.length > maxDesc) {
    desc = desc.slice(0, Math.max(0, maxDesc - 1)) + "\u2026";
  }

  return ` ${indicator} ${name}  ${color(desc, theme.dim)}`;
}
