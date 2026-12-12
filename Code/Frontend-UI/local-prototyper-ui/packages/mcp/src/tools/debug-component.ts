import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { completable } from "@modelcontextprotocol/sdk/server/completable.js";
import { z } from "zod";
import { BASE_URL } from "../constants.js";
import { fetchWithCache } from "../cache.js";
import { completeComponentNames } from "../helpers.js";

/** Parse CVA variants from component source code. */
function parseCvaVariants(source: string): Record<string, string[]> {
  const variants: Record<string, string[]> = {};
  const cvaMatch = source.match(/cva\s*\(\s*\[?[\s\S]*?\]?\s*,\s*\{/);
  if (!cvaMatch) return variants;

  const variantsStart = source.indexOf("variants:", cvaMatch.index!);
  if (variantsStart === -1) return variants;

  let depth = 0;
  let started = false;
  let blockStart = 0;
  for (let i = variantsStart; i < source.length; i++) {
    if (source[i] === "{") {
      if (!started) {
        started = true;
        blockStart = i + 1;
      }
      depth++;
    } else if (source[i] === "}") {
      depth--;
      if (started && depth === 0) {
        const block = source.slice(blockStart, i);
        const variantGroupRe = /(\w[\w-]*)\s*:\s*\{/g;
        let groupMatch;
        while ((groupMatch = variantGroupRe.exec(block)) !== null) {
          const groupName = groupMatch[1];
          let groupDepth = 1;
          let j = groupMatch.index! + groupMatch[0].length;
          const groupBlockStart = j;
          while (j < block.length && groupDepth > 0) {
            if (block[j] === "{") groupDepth++;
            else if (block[j] === "}") groupDepth--;
            j++;
          }
          const groupBlock = block.slice(groupBlockStart, j - 1);
          const keys: string[] = [];
          const keyRe = /(?:^|,)\s*"?([\w-]+)"?\s*:/gm;
          let keyMatch;
          while ((keyMatch = keyRe.exec(groupBlock)) !== null) {
            keys.push(keyMatch[1]);
          }
          if (keys.length > 0) {
            variants[groupName] = keys;
          }
        }
        break;
      }
    }
  }
  return variants;
}

/** Extract CSS custom property references from source. */
function extractTokenRefs(source: string): string[] {
  const tokens = new Set<string>();
  const varRe = /var\(--([a-z][\w-]*)\)/g;
  let match;
  while ((match = varRe.exec(source)) !== null) {
    tokens.add(`--${match[1]}`);
  }
  return [...tokens].sort();
}

/** Extract Tailwind CSS classes from source. */
function extractTailwindClasses(source: string): string[] {
  const classes = new Set<string>();
  // Match class strings in template literals and string literals
  const strRe = /["'`]([^"'`]*?)["'`]/g;
  let match;
  while ((match = strRe.exec(source)) !== null) {
    const str = match[1];
    // Split by whitespace and filter for Tailwind-like classes
    for (const cls of str.split(/\s+/)) {
      if (cls.match(/^[a-z][\w-]*(?::[\w-[\]]+)*$/)) {
        classes.add(cls);
      }
    }
  }
  return [...classes].sort();
}

/** Parse token values from the tokens CSS (fetched from server). */
function parseTokenValues(
  css: string,
  tokenNames: string[],
): Record<string, { light: string; dark: string }> {
  const result: Record<string, { light: string; dark: string }> = {};

  // Parse :root block
  const rootMatch = css.match(/:root\s*\{([\s\S]*?)\n\}/);
  const darkMatch = css.match(/\.dark\s*\{([\s\S]*?)\n\}/);

  for (const name of tokenNames) {
    const lightVal = extractValue(rootMatch?.[1] ?? "", name);
    const darkVal = extractValue(darkMatch?.[1] ?? "", name);
    if (lightVal || darkVal) {
      result[name] = { light: lightVal ?? "", dark: darkVal ?? "" };
    }
  }

  return result;
}

function extractValue(block: string, name: string): string | null {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`${escaped}\\s*:\\s*(.+?)\\s*;`, "m");
  const match = block.match(re);
  return match ? match[1].trim() : null;
}

/** Common issues and fixes database. */
const COMMON_ISSUES: Record<string, { issue: string; fix: string }[]> = {
  _general: [
    {
      issue: "Component styles not applying",
      fix: "Ensure globals.css has @import 'tailwindcss' and the Prototyper UI tokens block. Run `prototyper-ui doctor` to verify.",
    },
    {
      issue: "Dark mode not working",
      fix: "Ensure next-themes is configured and the .dark class is applied to <html>. Check that dark mode token overrides exist in globals.css.",
    },
    {
      issue: "Focus ring not visible",
      fix: "The focus-ring utility uses --color-ring. Verify --ring token is set in :root.",
    },
  ],
  button: [
    {
      issue: "Gradient variant looks flat",
      fix: "The default button uses pseudo-element gradients (::before, ::after). Ensure overflow-visible and isolate classes are not being overridden.",
    },
    {
      issue: "Active scale animation missing",
      fix: "The active:scale transform requires motion-safe. Check if prefers-reduced-motion is enabled.",
    },
  ],
  dialog: [
    {
      issue: "Backdrop not visible",
      fix: "Check --overlay-backdrop token value. It should be oklch(0% 0 0 / 0.40) in light mode.",
    },
    {
      issue: "Sheet variant not sliding from edge",
      fix: "Ensure the side prop is set correctly (top, right, bottom, left). The sheet uses CSS transforms for animation.",
    },
  ],
  select: [
    {
      issue: "Dropdown positioning broken",
      fix: "Base UI Select uses Floating UI for positioning. Ensure the trigger element has position: relative or the parent has a proper stacking context.",
    },
  ],
  slider: [
    {
      issue: "Fill not showing",
      fix: "The Slider uses an animated fill with the SliderIndicator sub-component. Ensure you're rendering it inside SliderTrack.",
    },
  ],
};

export function register(server: McpServer): void {
  server.tool(
    "debug_component",
    "Debug styling issues for a Prototyper UI component. Returns token values used, CSS class breakdown, CVA variants, and common issues with fixes.",
    {
      component: completable(
        z.string().describe("Component name (e.g. 'button', 'dialog')"),
        completeComponentNames,
      ),
      issue: z
        .string()
        .optional()
        .describe(
          "Optional description of the issue (e.g. 'dark mode colors wrong', 'focus ring missing')",
        ),
    },
    { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
    async ({ component, issue }) => {
      const name = component.trim().toLowerCase();

      if (!name) {
        return {
          content: [
            { type: "text" as const, text: "No component name provided." },
          ],
          isError: true,
        };
      }

      // Fetch component source
      let source: string;
      try {
        const regJson = await fetchWithCache(`${BASE_URL}/r/${name}.json`);
        const parsed = JSON.parse(regJson) as {
          files?: { content?: string }[];
        };
        source = parsed.files?.[0]?.content ?? "";
      } catch {
        return {
          content: [
            {
              type: "text" as const,
              text: `Could not fetch component "${name}". Verify the name is correct using list_components.`,
            },
          ],
          isError: true,
        };
      }

      if (!source) {
        return {
          content: [
            {
              type: "text" as const,
              text: `Component "${name}" has no source content available.`,
            },
          ],
          isError: true,
        };
      }

      // Fetch tokens CSS
      let tokensCss = "";
      try {
        tokensCss = await fetchWithCache(`${BASE_URL}/prototyper-tokens.css`);
      } catch {
        // Non-fatal — we can still show other diagnostics
      }

      // Analyze component
      const variants = parseCvaVariants(source);
      const tokenRefs = extractTokenRefs(source);
      const tokenValues = tokensCss
        ? parseTokenValues(tokensCss, tokenRefs)
        : {};

      // Build output
      const sections: string[] = [];

      sections.push(`# Debug: ${name}`);
      sections.push("");

      // Variants
      if (Object.keys(variants).length > 0) {
        sections.push("## CVA Variants");
        for (const [varName, options] of Object.entries(variants)) {
          sections.push(`- **${varName}**: ${options.join(", ")}`);
        }
        sections.push("");
      }

      // Token dependencies with values
      if (tokenRefs.length > 0) {
        sections.push("## Token Dependencies");
        sections.push("");
        sections.push("| Token | Light Value | Dark Value |");
        sections.push("|-------|-------------|------------|");
        for (const token of tokenRefs) {
          const vals = tokenValues[token];
          const light = vals?.light
            ? `\`${vals.light}\``
            : "_(not in tokens CSS)_";
          const dark = vals?.dark
            ? `\`${vals.dark}\``
            : "_(same as light or not set)_";
          sections.push(`| \`${token}\` | ${light} | ${dark} |`);
        }
        sections.push("");
      }

      // Common issues
      const componentIssues = [
        ...(COMMON_ISSUES._general ?? []),
        ...(COMMON_ISSUES[name] ?? []),
      ];

      if (issue) {
        sections.push("## Issue Analysis");
        sections.push("");
        sections.push(`Reported: "${issue}"`);
        sections.push("");

        // Try to match to known issues
        const issueLower = issue.toLowerCase();
        const relevant = componentIssues.filter(
          (ci) =>
            ci.issue.toLowerCase().includes(issueLower) ||
            issueLower.includes(ci.issue.toLowerCase().split(" ")[0]),
        );

        if (relevant.length > 0) {
          sections.push("### Possible Fixes");
          for (const fix of relevant) {
            sections.push(`- **${fix.issue}**: ${fix.fix}`);
          }
        } else {
          sections.push(
            "No specific known issue matched. Check the general troubleshooting tips below.",
          );
        }
        sections.push("");
      }

      // Always show common issues for this component
      sections.push("## Common Issues & Fixes");
      for (const ci of componentIssues) {
        sections.push(`- **${ci.issue}**: ${ci.fix}`);
      }
      sections.push("");

      // Debugging tips
      sections.push("## Debugging Steps");
      sections.push(
        "1. Run `bunx @prototyperco/cli doctor` to check project health",
      );
      sections.push(
        "2. Run `bunx @prototyperco/cli inspect " +
          name +
          "` for full component analysis",
      );
      sections.push(
        "3. Verify globals.css has the Prototyper UI tokens block (between TOKENS START/END comments)",
      );
      sections.push(
        "4. Check browser DevTools computed styles for the element — look for missing CSS custom properties",
      );
      sections.push(
        "5. If dark mode issues: verify .dark class on <html> and dark token overrides in globals.css",
      );

      return {
        content: [{ type: "text" as const, text: sections.join("\n") }],
      };
    },
  );
}
