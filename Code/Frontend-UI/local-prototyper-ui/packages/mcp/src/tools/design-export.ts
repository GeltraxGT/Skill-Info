import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import {
  resolveSession,
  toPascalCase,
  toKebabCase,
  collectElementTypes,
  generateComponentCode,
  requireBridgeSessionId,
  withPresence,
} from "./design-helpers.js";
import { generateThemeCSS } from "../theme/generate.js";
import {
  getBridgeClient,
  useBridge,
  appendBridgeHint,
} from "../bridge/client.js";
import { specToReact } from "../codegen/spec-to-react.js";

export function register(server: McpServer): void {
  server.tool(
    "design_export",
    "Export a design session as a React component with optional theme CSS.",
    {
      sessionId: z
        .string()
        .optional()
        .describe(
          "Session id for this design session. In file-backed mode, omitting it uses the local active session.",
        ),
      componentName: z
        .string()
        .optional()
        .describe(
          "PascalCase component name (default: derived from session name)",
        ),
      importPrefix: z
        .string()
        .optional()
        .default("@/components/proto")
        .describe("Import path prefix for components"),
      includeTheme: z
        .boolean()
        .optional()
        .default(true)
        .describe("Whether to include theme CSS in the export"),
      format: z
        .enum(["json", "react"])
        .optional()
        .default("react")
        .describe(
          "Output format: 'react' generates idiomatic TSX with proper component patterns, 'json' returns the raw spec",
        ),
    },
    { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
    async ({
      sessionId,
      componentName,
      importPrefix,
      includeTheme,
      format,
    }) => {
      try {
        const prefix = importPrefix ?? "@/components/proto";
        const shouldIncludeTheme = includeTheme ?? true;
        const outputFormat = format ?? "react";

        // --- Bridge path ---
        if (await useBridge()) {
          const client = getBridgeClient();
          const id = requireBridgeSessionId(sessionId, "design_export");

          return withPresence(client, id, "Exporting session", async () => {
            const state = await client.getSession(id);

            const name = componentName || toPascalCase(state.meta.name);
            const code =
              outputFormat === "react"
                ? specToReact(state.spec, {
                    componentName: name,
                    importStyle: "registry",
                    importPrefix: prefix,
                  })
                : generateComponentCode(state.spec, name, prefix);
            const types = collectElementTypes(state.spec);

            let themeCSS = "";
            if (shouldIncludeTheme) {
              themeCSS = state.themeCSS || generateThemeCSS(state.theme);
            }

            const installDeps = types.map(
              (t) => `@prototyperco/ui/${toKebabCase(t)}`,
            );

            const files: Array<{ path: string; content: string }> = [];
            files.push({
              path: `components/${toKebabCase(name)}.tsx`,
              content: code,
            });
            if (shouldIncludeTheme && themeCSS) {
              files.push({
                path: "styles/theme-tokens.css",
                content: themeCSS,
              });
            }

            return {
              content: [
                {
                  type: "text" as const,
                  text: JSON.stringify(
                    {
                      code,
                      themeCSS: shouldIncludeTheme ? themeCSS : undefined,
                      installDeps,
                      files,
                      source: "bridge",
                    },
                    null,
                    2,
                  ),
                },
              ],
            };
          });
        }

        // --- File-based fallback ---
        const session = resolveSession(sessionId);
        const name = componentName || toPascalCase(session.name);

        const code =
          outputFormat === "react"
            ? specToReact(session.spec, {
                componentName: name,
                importStyle: "registry",
                importPrefix: prefix,
              })
            : generateComponentCode(session.spec, name, prefix);
        const types = collectElementTypes(session.spec);

        // Generate theme CSS
        let themeCSS = "";
        if (shouldIncludeTheme) {
          themeCSS = session.themeCSS || generateThemeCSS(session.theme);
        }

        // Collect install dependencies (the component packages)
        const installDeps = types.map(
          (t) => `@prototyperco/ui/${toKebabCase(t)}`,
        );

        // Build file list
        const files: Array<{ path: string; content: string }> = [];
        files.push({
          path: `components/${toKebabCase(name)}.tsx`,
          content: code,
        });
        if (shouldIncludeTheme && themeCSS) {
          files.push({
            path: "styles/theme-tokens.css",
            content: themeCSS,
          });
        }

        const content: Array<{ type: "text"; text: string }> = [
          {
            type: "text" as const,
            text: JSON.stringify(
              {
                code,
                themeCSS: shouldIncludeTheme ? themeCSS : undefined,
                installDeps,
                files,
              },
              null,
              2,
            ),
          },
        ];

        return { content: appendBridgeHint(content, false) };
      } catch (error) {
        return {
          content: [
            {
              type: "text" as const,
              text: `Error exporting session: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    },
  );
}
