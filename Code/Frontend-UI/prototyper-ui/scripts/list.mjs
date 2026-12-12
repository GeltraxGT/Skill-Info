#!/usr/bin/env node
/**
 * List all available Prototyper UI components.
 * Checks local prototyper-manifest.json first, then falls back to remote.
 *
 * Usage:
 *   node scripts/list.mjs
 *
 * Output:
 *   Formatted list of all components to stdout.
 *
 * Environment:
 *   PROTOTYPER_UI_BASE_URL — override the base URL (default: https://prototyper-ui.com)
 */

import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const BASE_URL =
  process.env.PROTOTYPER_UI_BASE_URL || "https://prototyper-ui.com";
const FALLBACK_URL = "http://localhost:3333";

// Hardcoded registry fallback — matches registry.ts (52 components)
const LOCAL_COMPONENTS = [
  {
    name: "accordion",
    description: "Vertically stacked collapsible content panels.",
  },
  {
    name: "alert",
    description: "A status alert with title, description, and variants.",
  },
  {
    name: "alert-dialog",
    description: "A modal confirmation dialog with action and cancel buttons.",
  },
  {
    name: "autocomplete",
    description: "A searchable input with suggestion list.",
  },
  { name: "avatar", description: "An image avatar with fallback initials." },
  { name: "badge", description: "A small status indicator label." },
  { name: "breadcrumb", description: "Navigation breadcrumb trail." },
  {
    name: "button",
    description: "A button with gradient variants built on Base UI.",
  },
  { name: "card", description: "A surface container for grouped content." },
  { name: "checkbox", description: "A checkbox with animated checkmark." },
  {
    name: "checkbox-group",
    description: "A group of checkboxes with select-all support.",
  },
  {
    name: "collapsible",
    description: "A collapsible content section with trigger.",
  },
  {
    name: "color-picker",
    description: "An OKLCH color picker with area, sliders, and input.",
  },
  {
    name: "combobox",
    description: "An autocomplete input with filtering and multi-select.",
  },
  {
    name: "command-palette",
    description: "A searchable command interface with groups.",
  },
  { name: "context-menu", description: "A right-click context menu." },
  {
    name: "dialog",
    description: "A modal dialog with sheet variant (side prop).",
  },
  { name: "drawer", description: "A slide-in drawer panel." },
  {
    name: "field",
    description: "Form field wrapper with label, description, and error.",
  },
  { name: "fieldset", description: "An accessible fieldset with legend." },
  { name: "form", description: "A form container with submit handling." },
  {
    name: "form-field",
    description: "Auto-wired form field with react-hook-form integration.",
  },
  { name: "input", description: "A text input with field styling." },
  {
    name: "input-group",
    description: "Input with prefix/suffix addons and buttons.",
  },
  { name: "label", description: "An accessible form label." },
  { name: "menu", description: "A dropdown menu with submenus and selection." },
  {
    name: "menubar",
    description: "A horizontal menu bar with dropdown menus.",
  },
  {
    name: "meter",
    description: "A meter displaying a value within a known range.",
  },
  {
    name: "navigation-menu",
    description: "A site navigation menu with dropdowns.",
  },
  {
    name: "number-field",
    description: "A number input with increment/decrement controls.",
  },
  { name: "popover", description: "A popup anchored to a trigger element." },
  {
    name: "preview-card",
    description: "A hover card showing content preview.",
  },
  {
    name: "progress",
    description: "A progress bar showing completion status.",
  },
  { name: "radio-group", description: "A group of exclusive radio buttons." },
  { name: "resizable-panel", description: "Resizable split panel layout." },
  {
    name: "scroll-area",
    description: "A scrollable container with custom scrollbars.",
  },
  {
    name: "segmented-control",
    description: "A segmented button group for mode switching.",
  },
  { name: "select", description: "A dropdown select input." },
  {
    name: "separator",
    description: "A visual divider between content sections.",
  },
  { name: "skeleton", description: "An animated loading placeholder." },
  {
    name: "slider",
    description: "A slider input for selecting values within a range.",
  },
  { name: "spinner", description: "A loading spinner indicator." },
  { name: "switch", description: "A toggle switch with size variants." },
  { name: "tabs", description: "Tabbed content panels." },
  {
    name: "text-field",
    description: "A text input with integrated field wrapper.",
  },
  { name: "textarea", description: "A multi-line text input." },
  { name: "toast", description: "Toast notifications via Sonner." },
  { name: "toggle", description: "A two-state toggle button." },
  { name: "toggle-group", description: "A group of toggle buttons." },
  { name: "toolbar", description: "A toolbar with keyboard navigation." },
  { name: "tooltip", description: "A tooltip that appears on hover." },
  {
    name: "tree-view",
    description: "A hierarchical tree navigation component.",
  },
];

/**
 * Try fetching text from a URL with timeout.
 */
async function fetchText(url) {
  try {
    const response = await fetch(url, {
      headers: { "User-Agent": "PrototyperUI-Skill/1.0" },
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) return null;
    return await response.text();
  } catch {
    return null;
  }
}

/**
 * Walk up from cwd to find a file.
 */
function findFileUp(startDir, filenames) {
  let dir = path.resolve(startDir);
  const root = path.parse(dir).root;
  while (true) {
    for (const name of filenames) {
      const candidate = path.join(dir, name);
      if (fs.existsSync(candidate)) return { filePath: candidate, dir };
    }
    const parent = path.dirname(dir);
    if (parent === dir || dir === root) break;
    dir = parent;
  }
  return null;
}

/**
 * Resolve a @/ alias to an absolute path.
 */
function resolveAlias(alias, projectRoot) {
  if (alias.startsWith("@/")) {
    const suffix = alias.slice(2);
    const base = fs.existsSync(path.join(projectRoot, "src"))
      ? path.join(projectRoot, "src")
      : projectRoot;
    return path.join(base, suffix);
  }
  return path.resolve(projectRoot, alias);
}

/**
 * Compute SHA-256 hash matching CLI format.
 */
function computeHash(content) {
  return `sha256:${createHash("sha256").update(content, "utf8").digest("hex")}`;
}

/**
 * Try to read installed components from local manifest.
 */
function readLocalManifest() {
  const found = findFileUp(process.cwd(), [
    "prototyper.json",
    "components.json",
  ]);
  if (!found) return null;

  const projectRoot = found.dir;
  const manifestPath = path.join(projectRoot, "prototyper-manifest.json");
  if (!fs.existsSync(manifestPath)) return null;

  try {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf-8"));
    if (!manifest?.installed || typeof manifest.installed !== "object")
      return null;

    // Read config for protoDir
    const config = JSON.parse(fs.readFileSync(found.filePath, "utf-8"));
    const protoAlias = config.aliases?.proto ?? "@/components/proto";
    const protoDir = resolveAlias(protoAlias, projectRoot);

    const components = [];
    for (const [name, entry] of Object.entries(manifest.installed)) {
      let status = "installed";
      const filePath = path.join(protoDir, `${name}.tsx`);
      if (fs.existsSync(filePath)) {
        const localContent = fs.readFileSync(filePath, "utf-8");
        const localHash = computeHash(localContent);
        if (localHash !== entry.hash) {
          status = "customized";
        }
      } else {
        status = "missing";
      }
      components.push({
        name,
        version: entry.version,
        status,
        description: `v${entry.version}${status !== "installed" ? ` [${status.toUpperCase()}]` : ""}`,
      });
    }

    return { components, projectRoot };
  } catch {
    return null;
  }
}

/**
 * Parse the llms.txt content to extract component names and descriptions.
 */
function parseLlmsTxt(content) {
  const components = [];
  let inComponentsSection = false;

  for (const line of content.split("\n")) {
    if (line.trim() === "## Components") {
      inComponentsSection = true;
      continue;
    }

    // Exit when hitting another ## section
    if (inComponentsSection && line.trim().startsWith("## ")) {
      break;
    }

    if (inComponentsSection) {
      // Match: - [Title](url): Description
      // or:    - [Title](url)
      const match = line.match(
        /^\s*-\s*\[([^\]]+)\]\(([^)]+)\)(?:\s*:\s*(.+))?/,
      );
      if (match) {
        const title = match[1];
        const description = match[3] || "";
        // Extract component name from URL: .../components/button -> button
        const urlMatch = match[2].match(/\/components\/([a-z-]+)/);
        const name = urlMatch ? urlMatch[1] : title.toLowerCase();
        components.push({ name, title, description: description.trim() });
      }
    }
  }

  return components;
}

/**
 * Format components for output.
 */
function formatOutput(components, source) {
  const lines = [];
  lines.push(`# Prototyper UI Components (${components.length})`);
  lines.push(`# Source: ${source}`);
  lines.push("");

  const maxName = Math.max(...components.map((c) => c.name.length));

  for (const comp of components) {
    const padded = comp.name.padEnd(maxName + 2);
    const desc = comp.description || "";
    lines.push(`  ${padded}${desc}`);
  }

  lines.push("");
  lines.push(`# Docs: node scripts/docs.mjs <component>`);
  lines.push(`# Source: node scripts/source.mjs <component>`);

  return lines.join("\n");
}

async function main() {
  // Try local manifest first
  const local = readLocalManifest();
  if (local && local.components.length > 0) {
    console.log(
      formatOutput(local.components, `local manifest (${local.projectRoot})`),
    );
    console.error(
      `\n# Found ${local.components.length} installed components from local manifest`,
    );

    // Also fetch remote to show what's available but not installed
    let content = await fetchText(`${BASE_URL}/llms.txt`);
    if (!content && BASE_URL !== FALLBACK_URL) {
      content = await fetchText(`${FALLBACK_URL}/llms.txt`);
    }
    if (content) {
      const remote = parseLlmsTxt(content);
      const installedNames = new Set(local.components.map((c) => c.name));
      const available = remote.filter((c) => !installedNames.has(c.name));
      if (available.length > 0) {
        console.log(
          `\n# Available (not installed): ${available.map((c) => c.name).join(", ")}`,
        );
      }
    }
    return;
  }

  // Try primary URL
  console.error(`# Fetching component list from ${BASE_URL}/llms.txt ...`);
  let content = await fetchText(`${BASE_URL}/llms.txt`);
  let source = BASE_URL;

  // Try localhost fallback
  if (!content && BASE_URL !== FALLBACK_URL) {
    console.error(`# Primary URL failed, trying ${FALLBACK_URL}/llms.txt ...`);
    content = await fetchText(`${FALLBACK_URL}/llms.txt`);
    source = FALLBACK_URL;
  }

  if (content) {
    const components = parseLlmsTxt(content);
    if (components.length > 0) {
      console.log(formatOutput(components, source));
      console.error(`\n# Found ${components.length} components from ${source}`);
      return;
    }
  }

  // Final fallback: local registry
  console.error("# Remote fetch failed, using local registry fallback.");
  console.log(formatOutput(LOCAL_COMPONENTS, "local registry"));
  console.error(
    `\n# Found ${LOCAL_COMPONENTS.length} components (local fallback)`,
  );
}

main();
