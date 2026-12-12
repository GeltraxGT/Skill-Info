import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { completable } from "@modelcontextprotocol/sdk/server/completable.js";
import { z } from "zod";
import { BASE_URL } from "../constants.js";
import { fetchWithCache } from "../cache.js";
import { getComponentNames, completeComponentNames } from "../helpers.js";
import {
  findLocalConfig,
  readLocalManifest,
  readLocalComponent,
  isCustomized,
} from "../local-config.js";

/**
 * Try to read a component from the local protoDir.
 * Returns the source with a header indicating local/customized status, or null.
 */
function tryLocalSource(
  name: string,
): { text: string; customized: boolean } | null {
  const config = findLocalConfig(process.cwd());
  if (!config) return null;

  const localContent = readLocalComponent(config.protoDir, name);
  if (!localContent) return null;

  const manifest = readLocalManifest(config.projectRoot);
  const entry = manifest.installed[name];

  const customized = entry ? isCustomized(localContent, entry) : false;
  const marker = customized ? "[CUSTOMIZED] " : "[LOCAL] ";
  const version = entry?.version ?? "unknown";

  const text = [
    `${marker}Component: ${name} (v${version})`,
    `Source: ${config.protoDir}/${name}.tsx`,
    customized
      ? "Note: This file has been modified from the registry version."
      : "",
    "",
    "## Full Component Source",
    "",
    "```tsx",
    localContent,
    "```",
  ]
    .filter(Boolean)
    .join("\n");

  return { text, customized };
}

/**
 * Extract a section from the full LLM text.
 */
function extractSection(
  fullText: string,
  sections: string,
  name: string,
): string {
  if (sections === "all") return fullText;

  const sourceIdx = fullText.indexOf("## Full Component Source");
  const examplesIdx = fullText.indexOf("## All Examples");

  if (sections === "docs") {
    const end =
      sourceIdx !== -1
        ? sourceIdx
        : examplesIdx !== -1
          ? examplesIdx
          : fullText.length;
    return fullText.slice(0, end).trimEnd();
  }

  if (sections === "source") {
    if (sourceIdx === -1) return `(No source section found for "${name}")`;
    const end = examplesIdx !== -1 ? examplesIdx : fullText.length;
    return fullText.slice(sourceIdx, end).trimEnd();
  }

  // examples
  if (examplesIdx === -1) return `(No examples section found for "${name}")`;
  return fullText.slice(examplesIdx).trimEnd();
}

export function register(server: McpServer): void {
  server.tool(
    "get_component",
    "Get full docs, source code, and/or examples for Prototyper UI components. Supports batch (up to 5) and section filtering. Checks local project first, falls back to remote registry. Use after list_components or search_docs.",
    {
      component: completable(
        z
          .string()
          .max(500)
          .describe(
            "Component name(s), comma-separated for batch (e.g. 'button' or 'button,dialog,select')",
          ),
        completeComponentNames,
      ),
      sections: z
        .enum(["docs", "source", "examples", "all"])
        .default("all")
        .describe(
          "Which sections to return: 'docs' (usage/API), 'source' (full component code), 'examples' (all examples), 'all' (everything)",
        ),
    },
    { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
    async ({ component, sections }) => {
      const COMPONENT_NAME_RE = /^[a-z][a-z0-9-]*$/;
      const names = component
        .split(",")
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);

      if (names.length === 0) {
        return {
          content: [
            { type: "text" as const, text: "No component names provided." },
          ],
          isError: true,
        };
      }

      const invalidNames = names.filter((n) => !COMPONENT_NAME_RE.test(n));
      if (invalidNames.length > 0) {
        return {
          content: [
            {
              type: "text" as const,
              text: `Invalid component names: ${invalidNames.join(", ")}. Names must be lowercase kebab-case.`,
            },
          ],
          isError: true,
        };
      }

      if (names.length > 5) {
        return {
          content: [
            {
              type: "text" as const,
              text: "Maximum 5 components per request. Split into multiple calls.",
            },
          ],
          isError: true,
        };
      }

      const results: string[] = [];
      const errors: string[] = [];

      // For "source" sections, try local first for each component
      const remoteNames: string[] = [];
      const remoteIndices: number[] = [];

      for (let i = 0; i < names.length; i++) {
        const name = names[i];

        // Try local source first (only useful for "source" or "all" sections)
        if (sections === "source") {
          const local = tryLocalSource(name);
          if (local) {
            results.push(
              names.length > 1
                ? `---\n# ${name}\n---\n\n${local.text}`
                : local.text,
            );
            continue;
          }
        }

        remoteNames.push(name);
        remoteIndices.push(i);
      }

      // Fetch remaining from remote
      if (remoteNames.length > 0) {
        const settled = await Promise.allSettled(
          remoteNames.map((name) => fetchWithCache(`${BASE_URL}/llms/${name}`)),
        );

        for (let j = 0; j < remoteNames.length; j++) {
          const name = remoteNames[j];
          const result = settled[j];

          if (result.status === "fulfilled") {
            let output = extractSection(result.value, sections, name);

            // For "source" or "all" sections, check if local version is customized
            // and prepend a note
            if (sections === "all" || sections === "source") {
              const local = tryLocalSource(name);
              if (local?.customized) {
                output =
                  `> **Note:** You have a customized local version of "${name}". The source below is from the registry.\n> Use \`get_local_components\` to see your local version.\n\n` +
                  output;
              }
            }

            results.push(
              names.length > 1 ? `---\n# ${name}\n---\n\n${output}` : output,
            );
          } else {
            // Remote failed — try local as last resort
            const local = tryLocalSource(name);
            if (local) {
              results.push(
                names.length > 1
                  ? `---\n# ${name}\n---\n\n${local.text}`
                  : local.text,
              );
            } else {
              errors.push(
                `Error fetching "${name}": ${result.reason instanceof Error ? result.reason.message : String(result.reason)}`,
              );
            }
          }
        }
      }

      if (results.length === 0 && errors.length > 0) {
        const available = await getComponentNames().catch(() => []);
        const hint =
          available.length > 0
            ? `\n\nAvailable components: ${available.join(", ")}`
            : "";
        return {
          content: [{ type: "text" as const, text: errors.join("\n") + hint }],
          isError: true,
        };
      }

      const text =
        errors.length > 0
          ? results.join("\n\n") + "\n\n---\n⚠️ " + errors.join("\n")
          : results.join("\n\n");

      return { content: [{ type: "text" as const, text }] };
    },
  );
}
