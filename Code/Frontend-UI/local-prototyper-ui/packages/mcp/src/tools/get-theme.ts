import fs from "node:fs";
import path from "node:path";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { BASE_URL } from "../constants.js";
import { fetchWithCache } from "../cache.js";

/**
 * Parse CSS custom properties from :root and .dark blocks in a CSS file.
 * Returns structured JSON with light and dark token objects.
 */
export function parseCSSTokens(
  css: string,
): Record<string, Record<string, string>> {
  const tokens: Record<string, Record<string, string>> = {
    light: {},
    dark: {},
  };

  // Extract :root block
  const rootMatch = css.match(/:root\s*\{([\s\S]*?)\n\}/);
  if (rootMatch) {
    const lines = rootMatch[1].split("\n");
    for (const line of lines) {
      const m = line.match(/^\s*--([\w-]+)\s*:\s*(.+?)\s*;/);
      if (m) {
        tokens.light[m[1]] = m[2];
      }
    }
  }

  // Extract .dark block
  const darkMatch = css.match(/\.dark\s*\{([\s\S]*?)\n\}/);
  if (darkMatch) {
    const lines = darkMatch[1].split("\n");
    for (const line of lines) {
      const m = line.match(/^\s*--([\w-]+)\s*:\s*(.+?)\s*;/);
      if (m) {
        tokens.dark[m[1]] = m[2];
      }
    }
  }

  return tokens;
}

/**
 * Try to find and read a local globals.css with Prototyper tokens.
 * Searches common locations relative to cwd.
 */
function readLocalTheme(cwd: string): string | null {
  // Check prototyper.json for custom CSS path
  const configPath = path.join(cwd, "prototyper.json");
  let cssRelPath = "app/globals.css";
  if (fs.existsSync(configPath)) {
    try {
      const config = JSON.parse(fs.readFileSync(configPath, "utf-8"));
      if (config.tailwind?.css) {
        cssRelPath = config.tailwind.css;
      }
    } catch {
      // ignore malformed config
    }
  }

  // Try configured path first, then common alternatives
  const candidates = [
    cssRelPath,
    "app/globals.css",
    "src/app/globals.css",
    "src/globals.css",
    "styles/globals.css",
  ];

  // Deduplicate
  const seen = new Set<string>();
  for (const rel of candidates) {
    if (seen.has(rel)) continue;
    seen.add(rel);
    const full = path.join(cwd, rel);
    if (fs.existsSync(full)) {
      const content = fs.readFileSync(full, "utf-8");
      // Only return if it looks like it has Prototyper tokens
      if (content.includes("--primary:") && content.includes("--background:")) {
        return content;
      }
    }
  }

  return null;
}

export function register(server: McpServer): void {
  server.tool(
    "get_theme",
    "Get Prototyper UI's complete CSS design tokens — OKLCH colors, surfaces, shadows, easings, utilities for light and dark modes. Checks local globals.css first, falls back to remote. Use design_theme to apply themes to a live preview session.",
    {},
    {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    async () => {
      try {
        // Try local globals.css first
        const localCSS = readLocalTheme(process.cwd());
        if (localCSS) {
          const tokens = parseCSSTokens(localCSS);
          const lightCount = Object.keys(tokens.light).length;
          const darkCount = Object.keys(tokens.dark).length;

          return {
            content: [
              {
                type: "text" as const,
                text:
                  `[LOCAL THEME — ${lightCount} light tokens, ${darkCount} dark tokens]\n\n` +
                  JSON.stringify(tokens, null, 2) +
                  "\n\n--- Raw CSS ---\n\n" +
                  localCSS,
              },
            ],
          };
        }

        // Fall back to remote
        const css = await fetchWithCache(`${BASE_URL}/prototyper-tokens.css`);
        return { content: [{ type: "text" as const, text: css }] };
      } catch (error) {
        return {
          content: [
            {
              type: "text" as const,
              text: `Error fetching theme tokens: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    },
  );
}
