import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { createBridgeClient } from "@prototyperco/bridge-client";
import {
  toPascalCase,
  toKebabCase,
  collectElementTypes,
} from "./design-helpers.js";
import { specToReact } from "../codegen/spec-to-react.js";
import { getBridgeClient, useBridge } from "../bridge/client.js";

/**
 * Parse a Prototyper design preview URL into session ID and bridge API URL.
 *
 * Accepted formats:
 *   https://prototyper-ui.com/design?session=abc&api=http://localhost:4321
 *   http://localhost:3333/design?session=abc&api=localhost:4321
 *   http://localhost:4321/design?session=abc  (api defaults to origin)
 */
function parseDesignUrl(raw: string): {
  sessionId: string;
  apiUrl: string;
} {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new Error(
      `Invalid URL: "${raw}". Expected a design preview URL like https://prototyper-ui.com/design?session=<id>&api=<bridgeUrl>`,
    );
  }

  const sessionId = url.searchParams.get("session");
  if (!sessionId) {
    throw new Error(
      `URL is missing the "session" query parameter. Expected: ${url.origin}/design?session=<id>`,
    );
  }

  let apiUrl = url.searchParams.get("api");
  if (apiUrl) {
    // Decode if it was URL-encoded
    apiUrl = decodeURIComponent(apiUrl);
    // Add protocol if missing
    if (!apiUrl.startsWith("http://") && !apiUrl.startsWith("https://")) {
      apiUrl = `http://${apiUrl}`;
    }
  } else {
    // No api param — default to the configured bridge
    apiUrl =
      process.env.PROTOTYPER_BRIDGE_URL ||
      "https://aa-prototyper-bridge.fly.dev";
  }

  return { sessionId, apiUrl };
}

export function register(server: McpServer): void {
  server.tool(
    "design_extract",
    "Extract a design from a Prototyper preview URL. Returns the full spec, theme, and optionally React code. Use this when you have a design preview URL and want to inspect or re-use the design.",
    {
      url: z
        .string()
        .describe(
          'Prototyper design preview URL, e.g. "https://prototyper-ui.com/design?session=abc&api=http://localhost:4321"',
        ),
      format: z
        .enum(["full", "react", "spec-only", "theme-only"])
        .optional()
        .default("full")
        .describe(
          "Output format: 'full' returns spec + theme + metadata, 'react' adds generated TSX code, 'spec-only' returns just the spec, 'theme-only' returns just theme CSS",
        ),
      componentName: z
        .string()
        .optional()
        .describe(
          "PascalCase component name for React export (default: derived from session name)",
        ),
      importPrefix: z
        .string()
        .optional()
        .default("@/components/proto")
        .describe("Import path prefix for generated React code"),
    },
    { readOnlyHint: true, destructiveHint: false, openWorldHint: true },
    async ({ url: rawUrl, format, componentName, importPrefix }) => {
      try {
        const outputFormat = format ?? "full";
        const prefix = importPrefix ?? "@/components/proto";

        const { sessionId, apiUrl } = parseDesignUrl(rawUrl);

        // Create a client pointing at the extracted API URL.
        // If it matches the configured bridge, reuse the singleton.
        const configuredUrl =
          process.env.PROTOTYPER_BRIDGE_URL ||
          "https://aa-prototyper-bridge.fly.dev";
        const client =
          apiUrl === configuredUrl && (await useBridge())
            ? getBridgeClient()
            : createBridgeClient({ baseUrl: apiUrl });

        // Fetch the session state
        let state;
        try {
          state = await client.getSession(sessionId);
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          return {
            content: [
              {
                type: "text" as const,
                text: `Failed to fetch session "${sessionId}" from ${apiUrl}: ${msg}\n\nMake sure the bridge server is running and the session ID is correct.`,
              },
            ],
            isError: true,
          };
        }

        const result: Record<string, unknown> = {
          sessionId: state.meta.id,
          name: state.meta.name,
          description: state.meta.description,
          revision: state.meta.revision,
          componentCount: Object.keys(state.spec.elements).length,
          source: apiUrl,
        };

        switch (outputFormat) {
          case "spec-only":
            result.spec = state.spec;
            break;

          case "theme-only":
            result.theme = state.theme;
            result.themeCSS = state.themeCSS;
            break;

          case "react": {
            result.spec = state.spec;
            result.theme = state.theme;
            result.themeCSS = state.themeCSS;

            const name = componentName || toPascalCase(state.meta.name);
            const code = specToReact(state.spec, {
              componentName: name,
              importStyle: "registry",
              importPrefix: prefix,
            });
            const types = collectElementTypes(state.spec);
            const installDeps = types.map(
              (t) => `@prototyperco/ui/${toKebabCase(t)}`,
            );

            result.code = code;
            result.installDeps = installDeps;
            result.files = [
              {
                path: `components/${toKebabCase(name)}.tsx`,
                content: code,
              },
              ...(state.themeCSS
                ? [
                    {
                      path: "styles/theme-tokens.css",
                      content: state.themeCSS,
                    },
                  ]
                : []),
            ];
            break;
          }

          case "full":
          default:
            result.spec = state.spec;
            result.theme = state.theme;
            result.themeCSS = state.themeCSS;
            result.elementNames = Object.keys(state.spec.elements);
            break;
        }

        return {
          content: [
            {
              type: "text" as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return {
          content: [
            {
              type: "text" as const,
              text: `Error extracting design: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    },
  );
}
