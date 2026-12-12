#!/usr/bin/env node
/**
 * Fetch design tokens CSS for Prototyper UI.
 * Checks local globals.css first, falls back to remote.
 *
 * Usage:
 *   node scripts/theme.mjs
 *
 * Output:
 *   Full CSS token content to stdout.
 *
 * Environment:
 *   PROTOTYPER_UI_BASE_URL — override the base URL (default: https://prototyper-ui.com)
 */

import fs from "node:fs";
import path from "node:path";

const BASE_URL =
  process.env.PROTOTYPER_UI_BASE_URL || "https://prototyper-ui.com";
const FALLBACK_URL = "http://localhost:3333";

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
 * Try to read the user's local globals.css with Prototyper tokens.
 * Returns the CSS content or null.
 */
function readLocalTheme() {
  const found = findFileUp(process.cwd(), [
    "prototyper.json",
    "components.json",
  ]);
  if (!found) return null;

  const projectRoot = found.dir;
  let cssRelPath = "app/globals.css";

  try {
    const config = JSON.parse(fs.readFileSync(found.filePath, "utf-8"));
    if (config.tailwind?.css) {
      cssRelPath = config.tailwind.css;
    }
  } catch {
    // ignore malformed config
  }

  // Try configured path first, then common alternatives
  const candidates = [
    cssRelPath,
    "app/globals.css",
    "src/app/globals.css",
    "src/globals.css",
    "styles/globals.css",
  ];

  const seen = new Set();
  for (const rel of candidates) {
    if (seen.has(rel)) continue;
    seen.add(rel);
    const full = path.join(projectRoot, rel);
    if (fs.existsSync(full)) {
      const content = fs.readFileSync(full, "utf-8");
      // Only return if it looks like it has Prototyper tokens
      if (content.includes("--primary:") && content.includes("--background:")) {
        return { content, filePath: full };
      }
    }
  }

  return null;
}

/**
 * Try fetching text from a URL with timeout.
 */
async function fetchText(url) {
  try {
    const response = await fetch(url, {
      headers: { "User-Agent": "PrototyperUI-Skill/1.0" },
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) return null;
    return await response.text();
  } catch {
    return null;
  }
}

async function main() {
  // Try local globals.css first
  const local = readLocalTheme();
  if (local) {
    console.log(`/* [LOCAL THEME] Source: ${local.filePath} */\n`);
    console.log(local.content);
    console.error(`\n# Found local theme at ${local.filePath}`);
    console.error(`# ${local.content.split("\n").length} lines of CSS`);
    return;
  }

  // Try primary URL
  console.error(
    `# Fetching design tokens from ${BASE_URL}/prototyper-tokens.css ...`,
  );
  let content = await fetchText(`${BASE_URL}/prototyper-tokens.css`);
  let source = BASE_URL;

  // Try localhost fallback
  if (!content && BASE_URL !== FALLBACK_URL) {
    console.error(
      `# Primary failed, trying ${FALLBACK_URL}/prototyper-tokens.css ...`,
    );
    content = await fetchText(`${FALLBACK_URL}/prototyper-tokens.css`);
    source = FALLBACK_URL;
  }

  if (content) {
    console.log(content);
    console.error(`\n# Successfully fetched design tokens from ${source}`);
    console.error(`# ${content.split("\n").length} lines of CSS`);
  } else {
    console.error(
      `# Error: Failed to fetch design tokens from both ${BASE_URL} and ${FALLBACK_URL}`,
    );
    console.error(`# Make sure the docs server is running: pnpm dev`);
    process.exit(1);
  }
}

main();
