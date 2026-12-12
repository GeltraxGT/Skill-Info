import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { getStore } from "../session/shared.js";
import { DEFAULT_THEME } from "../session/types.js";
import type { Spec, ThemeParams } from "../session/types.js";
import {
  getBridgeClient,
  useBridge,
  appendBridgeHint,
} from "../bridge/client.js";

export function register(server: McpServer): void {
  server.tool(
    "design_create",
    "Create a new live design session. Prefer description and template for the first draft; returns a sessionId and preview URL for real-time browser rendering.",
    {
      name: z.string().describe('Session name, e.g. "Login Page"'),
      spec: z
        .string()
        .optional()
        .describe(
          "Optional full Compose spec as JSON string. Use this only when you already have a complete first-pass layout; otherwise prefer description and template.",
        ),
      description: z
        .string()
        .optional()
        .describe(
          'Preferred way to start a session. Short human description, e.g. "A login form with email and password".',
        ),
      theme: z
        .object({
          hue: z.number().min(0).max(360).optional(),
          chroma: z.number().min(0).max(0.4).optional(),
          lightness: z.number().min(0).max(1).optional(),
          grayChroma: z.number().min(0).max(0.03).optional(),
          radius: z.number().min(0).optional(),
          font: z.string().optional(),
        })
        .optional()
        .describe("Theme overrides (merged with defaults)"),
      template: z
        .string()
        .optional()
        .describe(
          'Pre-built template ID (e.g. "landing-page", "dashboard", "settings", "login", "blog-post", "pricing", "404", "onboarding"). Prefer this for standard page shapes. Use design_templates to list all.',
        ),
    },
    { readOnlyHint: false, destructiveHint: false, openWorldHint: false },
    async ({
      name,
      spec: specStr,
      description,
      theme: themeOverrides,
      template,
    }) => {
      try {
        // Parse spec if provided
        let parsedSpec: Spec | undefined;
        if (specStr) {
          try {
            parsedSpec = JSON.parse(specStr) as Spec;
          } catch (e) {
            return {
              content: [
                {
                  type: "text" as const,
                  text: `Invalid JSON in spec: ${e instanceof Error ? e.message : String(e)}`,
                },
              ],
              isError: true,
            };
          }

          // Validate spec structure
          if (!parsedSpec.root || !parsedSpec.elements) {
            return {
              content: [
                {
                  type: "text" as const,
                  text: 'Invalid spec: must contain "root" and "elements" properties.',
                },
              ],
              isError: true,
            };
          }
        }

        // Merge theme overrides with defaults
        let theme: ThemeParams | undefined;
        if (themeOverrides) {
          theme = {
            ...DEFAULT_THEME,
            ...Object.fromEntries(
              Object.entries(themeOverrides).filter(([, v]) => v !== undefined),
            ),
          } as ThemeParams;
        }

        // --- Bridge path ---
        if (await useBridge()) {
          const client = getBridgeClient();
          const result = await client.createSession({
            name,
            spec: parsedSpec,
            theme,
            description,
            template,
          });

          // Signal presence: session created
          await client
            .setPresence(result.id, {
              agentId: "claude",
              status: "done",
              summary: "Session created",
              name: "Claude",
            })
            .catch(() => {});

          return {
            content: [
              {
                type: "text" as const,
                text: [
                  `Preview URL: ${result.previewUrl}`,
                  "",
                  JSON.stringify(
                    {
                      sessionId: result.id,
                      previewUrl: result.previewUrl,
                      revision: result.revision,
                      source: "bridge",
                    },
                    null,
                    2,
                  ),
                ].join("\n"),
              },
            ],
          };
        }

        // --- File-based fallback ---
        const store = getStore();
        const session = store.create(name, parsedSpec, theme);

        // Set description if provided
        if (description) {
          session.description = description;
          store.persist(session);
        }

        const componentCount = Object.keys(session.spec.elements).length;

        const previewBase =
          process.env.PROTOTYPER_PREVIEW_BASE_URL ||
          "https://prototyper-ui.com";
        const apiPort = process.env.PROTOTYPER_PREVIEW_PORT || "4321";

        const content: Array<{ type: "text"; text: string }> = [
          {
            type: "text" as const,
            text: JSON.stringify(
              {
                sessionId: session.id,
                previewUrl: `${previewBase}/design?session=${session.id}&api=${encodeURIComponent(`http://localhost:${apiPort}`)}`,
                apiUrl: `http://localhost:${apiPort}`,
                revision: session.revision,
                componentCount,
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
              text: `Error creating session: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    },
  );
}
