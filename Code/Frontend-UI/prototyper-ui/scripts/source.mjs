#!/usr/bin/env node
/**
 * Fetch source code for a Prototyper UI component.
 * Checks local protoDir first, falls back to remote registry.
 *
 * Usage:
 *   node scripts/source.mjs button
 *   node scripts/source.mjs button dialog
 *
 * Output:
 *   Full TSX source code for each component to stdout.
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
 * Get local project config and protoDir.
 */
function getLocalConfig() {
  const found = findFileUp(process.cwd(), [
    "prototyper.json",
    "components.json",
  ]);
  if (!found) return null;

  try {
    const config = JSON.parse(fs.readFileSync(found.filePath, "utf-8"));
    const protoAlias = config.aliases?.proto ?? "@/components/proto";
    const protoDir = resolveAlias(protoAlias, found.dir);
    return { projectRoot: found.dir, protoDir, config };
  } catch {
    return null;
  }
}

/**
 * Read local manifest for customization detection.
 */
function readManifest(projectRoot) {
  const manifestPath = path.join(projectRoot, "prototyper-manifest.json");
  if (!fs.existsSync(manifestPath)) return null;
  try {
    const raw = JSON.parse(fs.readFileSync(manifestPath, "utf-8"));
    return raw?.installed ?? null;
  } catch {
    return null;
  }
}

/**
 * Try to read component source from local protoDir.
 */
function readLocalSource(name) {
  const localConfig = getLocalConfig();
  if (!localConfig) return null;

  const filePath = path.join(localConfig.protoDir, `${name}.tsx`);
  if (!fs.existsSync(filePath)) return null;

  try {
    const content = fs.readFileSync(filePath, "utf-8");
    const installed = readManifest(localConfig.projectRoot);
    const entry = installed?.[name];

    let status = "local";
    if (entry) {
      const localHash = computeHash(content);
      status = localHash !== entry.hash ? "customized" : "pristine";
    }

    return { content, filePath, status };
  } catch {
    return null;
  }
}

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
 * Extract the "Full Component Source" section from LLM docs text.
 */
function extractSource(text) {
  const marker = "## Full Component Source";
  const idx = text.indexOf(marker);
  if (idx === -1) return null;

  const afterMarker = text.slice(idx + marker.length);

  // Find the tsx code block
  const codeStart = afterMarker.indexOf("```tsx\n");
  if (codeStart === -1) return null;

  const codeBody = afterMarker.slice(codeStart + 6); // skip ```tsx\n
  const codeEnd = codeBody.indexOf("\n```");
  if (codeEnd === -1) return null;

  return codeBody.slice(0, codeEnd);
}

/**
 * Fetch source for a single component — local first, then remote.
 */
async function fetchComponentSource(component) {
  const name = component.toLowerCase();

  // Try local source first
  const local = readLocalSource(name);
  if (local) {
    const tag =
      local.status === "customized"
        ? "[CUSTOMIZED] "
        : local.status === "pristine"
          ? "[LOCAL] "
          : "";
    return {
      component: name,
      source: local.content,
      origin: `local (${local.filePath})`,
      tag,
    };
  }

  // Fall back to remote
  console.error(
    `# Fetching source for "${name}" from ${BASE_URL}/llms/${name} ...`,
  );
  let content = await fetchText(`${BASE_URL}/llms/${name}`);

  // Try localhost fallback
  if (!content && BASE_URL !== FALLBACK_URL) {
    console.error(`# Primary failed, trying ${FALLBACK_URL}/llms/${name} ...`);
    content = await fetchText(`${FALLBACK_URL}/llms/${name}`);
  }

  if (!content) {
    return {
      component: name,
      error: `Failed to fetch from both ${BASE_URL} and ${FALLBACK_URL}. Component may not exist.`,
    };
  }

  const source = extractSource(content);
  if (!source) {
    return {
      component: name,
      error: `Docs fetched but "Full Component Source" section not found for "${name}"`,
    };
  }

  return { component: name, source, origin: "remote registry", tag: "" };
}

function printUsage() {
  console.error("Usage: node scripts/source.mjs <component1> [component2] ...");
  console.error("Example: node scripts/source.mjs button");
  console.error("Example: node scripts/source.mjs button dialog");
}

async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    printUsage();
    process.exit(1);
  }

  const results = [];

  for (const arg of args) {
    const result = await fetchComponentSource(arg);
    results.push(result);
  }

  // Output
  if (results.length === 1) {
    const result = results[0];
    if (result.source) {
      console.log(`// ${result.tag}Component: ${result.component}`);
      console.log(`// Source: ${result.origin}`);
      console.log("");
      console.log(result.source);
      console.error(
        `\n# Successfully extracted source for "${result.component}" from ${result.origin}`,
      );
    } else {
      console.error(`# Error: ${result.error}`);
      process.exit(1);
    }
  } else {
    let hasError = false;

    for (const result of results) {
      if (result.source) {
        console.log(`// ============================================`);
        console.log(`// ${result.tag}Component: ${result.component}`);
        console.log(`// Source: ${result.origin}`);
        console.log(`// ============================================`);
        console.log("");
        console.log(result.source);
        console.log("");
        console.error(
          `# Successfully extracted source for "${result.component}" from ${result.origin}`,
        );
      } else {
        console.error(`# Error for "${result.component}": ${result.error}`);
        hasError = true;
      }
    }

    const successCount = results.filter((r) => r.source).length;
    console.error(
      `\n# Extracted source for ${successCount}/${results.length} components`,
    );

    if (hasError) process.exit(1);
  }
}

main();
