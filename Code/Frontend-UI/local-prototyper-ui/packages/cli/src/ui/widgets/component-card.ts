import { theme, color, visibleLength } from "../theme.js";
import { terminalWidth } from "../renderer.js";

export interface ComponentCardData {
  name: string;
  description: string;
  variants?: Record<string, string[]>;
  props?: { name: string; type: string; optional: boolean }[];
  events?: string[];
  baseUI?: string;
  importPath?: string;
}

export interface ComponentCardOptions {
  /** Compact mode shows only variants/props/events (used by `props` command). */
  compact?: boolean;
  width?: number;
}

/**
 * Render a bordered component card with sections for variants, props, events, etc.
 */
export function renderComponentCard(
  data: ComponentCardData,
  options: ComponentCardOptions = {},
): string {
  const maxWidth = options.width ?? Math.min(terminalWidth() - 2, 72);
  const { box } = theme;
  const innerWidth = maxWidth - 4;
  const lines: string[] = [];

  const pad = (s: string) => {
    const vis = visibleLength(s);
    return vis >= innerWidth ? s : s + " ".repeat(innerWidth - vis);
  };

  const row = (s: string) =>
    color(box.v, theme.primary) +
    " " +
    pad(s) +
    " " +
    color(box.v, theme.primary);

  // Title Case name
  const titleName = data.name
    .split("-")
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join("");

  // Top border with title
  const titleText = ` ${titleName} `;
  const titleLen = visibleLength(titleText);
  const remainingH = Math.max(0, maxWidth - 2 - titleLen);
  lines.push(
    color(box.tl, theme.primary) +
      color(box.h, theme.primary) +
      `${theme.bold}${titleText}${theme.reset}` +
      color(box.h.repeat(remainingH), theme.primary) +
      color(box.tr, theme.primary),
  );

  // Description
  if (data.description) {
    lines.push(row(color(data.description, theme.muted)));
    lines.push(row(""));
  }

  // Variants
  const variants = data.variants ?? {};
  if (Object.keys(variants).length > 0) {
    lines.push(row(color("Variants", `${theme.bold}${theme.info}`)));
    for (const [variantName, options] of Object.entries(variants)) {
      const optionStr = options
        .map((o) => color(o, theme.cyan))
        .join(color(" \u2502 ", theme.muted));
      lines.push(row(`  ${color(variantName + ":", theme.bold)} ${optionStr}`));
    }
    lines.push(row(""));
  }

  // Props
  const props = data.props ?? [];
  if (props.length > 0) {
    lines.push(row(color("Props", `${theme.bold}${theme.info}`)));
    for (const prop of props) {
      const opt = prop.optional ? color("?", theme.muted) : "";
      lines.push(
        row(
          `  ${color(prop.name, theme.success)}${opt}: ${color(prop.type, theme.cyan)}`,
        ),
      );
    }
    lines.push(row(""));
  }

  // Events
  const events = data.events ?? [];
  if (events.length > 0) {
    lines.push(row(color("Events", `${theme.bold}${theme.info}`)));
    lines.push(row(`  ${events.join(", ")}`));
    lines.push(row(""));
  }

  // Non-compact sections: Base and Import
  if (!options.compact) {
    if (data.baseUI) {
      lines.push(row(`${color("Base:", theme.bold)} ${data.baseUI}`));
    }

    if (data.importPath) {
      lines.push(
        row(
          `${color("Import:", theme.bold)} ${color(data.importPath, theme.muted)}`,
        ),
      );
    }

    if (data.baseUI || data.importPath) {
      // Ensure there's content before the bottom border
    }
  }

  // Bottom border
  lines.push(
    color(box.bl, theme.primary) +
      color(box.h.repeat(maxWidth - 2), theme.primary) +
      color(box.br, theme.primary),
  );

  return lines.join("\n");
}
