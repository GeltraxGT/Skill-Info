#!/usr/bin/env node
/**
 * Fetch documentation for one or more Prototyper UI components.
 *
 * Usage:
 *   node scripts/docs.mjs button
 *   node scripts/docs.mjs button dialog select
 *
 * Output:
 *   Full component documentation (MDX-transformed) including usage examples,
 *   props, source code, and all examples — to stdout.
 *
 * Environment:
 *   PROTOTYPER_UI_BASE_URL — override the base URL (default: https://prototyper-ui.com)
 */

const BASE_URL =
  process.env.PROTOTYPER_UI_BASE_URL || "https://prototyper-ui.com";
const FALLBACK_URL = "http://localhost:3333";

const KNOWN_COMPONENTS = [
  "accordion",
  "alert",
  "alert-dialog",
  "autocomplete",
  "avatar",
  "badge",
  "breadcrumb",
  "button",
  "card",
  "checkbox",
  "checkbox-group",
  "collapsible",
  "color-picker",
  "combobox",
  "command-palette",
  "context-menu",
  "dialog",
  "drawer",
  "field",
  "fieldset",
  "form",
  "form-field",
  "input",
  "input-group",
  "label",
  "menu",
  "menubar",
  "meter",
  "navigation-menu",
  "number-field",
  "popover",
  "preview-card",
  "progress",
  "radio-group",
  "resizable-panel",
  "scroll-area",
  "segmented-control",
  "select",
  "separator",
  "skeleton",
  "slider",
  "spinner",
  "switch",
  "tabs",
  "text-field",
  "textarea",
  "toast",
  "toggle",
  "toggle-group",
  "toolbar",
  "tooltip",
  "tree-view",
];

/**
 * Try fetching text from a URL with timeout.
 */
async function fetchText(url) {
  try {
    const response = await fetch(url, {
      headers: { "User-Agent": "PrototyperUI-Skill/1.0" },
      signal: AbortSignal.timeout(30000),
    });
    if (!response.ok) return null;
    return await response.text();
  } catch {
    return null;
  }
}

/**
 * Fetch docs for a single component, trying primary then fallback URL.
 */
async function fetchComponentDocs(component) {
  const name = component.toLowerCase();

  // Validate component name
  if (!KNOWN_COMPONENTS.includes(name)) {
    return {
      component: name,
      error: `Unknown component "${name}". Available: ${KNOWN_COMPONENTS.join(", ")}`,
    };
  }

  // Try primary URL
  console.error(
    `# Fetching docs for "${name}" from ${BASE_URL}/llms/${name} ...`,
  );
  let content = await fetchText(`${BASE_URL}/llms/${name}`);

  // Try localhost fallback
  if (!content && BASE_URL !== FALLBACK_URL) {
    console.error(`# Primary failed, trying ${FALLBACK_URL}/llms/${name} ...`);
    content = await fetchText(`${FALLBACK_URL}/llms/${name}`);
  }

  if (content) {
    return {
      component: name,
      content,
      source: content ? BASE_URL : FALLBACK_URL,
    };
  }

  return {
    component: name,
    error: `Failed to fetch docs for "${name}" from both ${BASE_URL} and ${FALLBACK_URL}`,
  };
}

function printUsage() {
  console.error("Usage: node scripts/docs.mjs <component1> [component2] ...");
  console.error("Example: node scripts/docs.mjs button");
  console.error("Example: node scripts/docs.mjs button dialog select");
  console.error("");
  console.error("Available components:");
  for (const name of KNOWN_COMPONENTS) {
    console.error(`  - ${name}`);
  }
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    printUsage();
    process.exit(1);
  }

  const results = [];

  for (const arg of args) {
    const result = await fetchComponentDocs(arg);
    results.push(result);
  }

  // Output
  if (results.length === 1) {
    const result = results[0];
    if (result.content) {
      console.log(result.content);
      console.error(`\n# Successfully fetched docs for "${result.component}"`);
    } else {
      console.error(`# Error: ${result.error}`);
      process.exit(1);
    }
  } else {
    // Multiple components — output each with a separator
    let hasError = false;

    for (const result of results) {
      if (result.content) {
        console.log(result.content);
        console.log("\n---\n");
        console.error(`# Successfully fetched docs for "${result.component}"`);
      } else {
        console.error(`# Error for "${result.component}": ${result.error}`);
        hasError = true;
      }
    }

    const successCount = results.filter((r) => r.content).length;
    console.error(
      `\n# Fetched ${successCount}/${results.length} component docs`,
    );

    if (hasError) process.exit(1);
  }
}

main();
