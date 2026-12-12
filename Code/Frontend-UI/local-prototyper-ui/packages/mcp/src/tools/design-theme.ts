import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { getStore } from "../session/shared.js";
import {
  requireBridgeSessionId,
  resolveSession,
  withPresence,
} from "./design-helpers.js";
import { parseNaturalLanguage } from "../theme/parse-natural-language.js";
import { resolvePreset } from "../theme/presets.js";
import { generateThemeCSS } from "../theme/generate.js";
import type { ThemeParams } from "../session/types.js";
import {
  getBridgeClient,
  useBridge,
  appendBridgeHint,
} from "../bridge/client.js";

export function register(server: McpServer): void {
  server.tool(
    "design_theme",
    "Update the theme of a design session. Accepts natural language descriptions, preset names, or explicit parameters.",
    {
      sessionId: z
        .string()
        .optional()
        .describe(
          "Session id for this design session. In file-backed mode, omitting it uses the local active session.",
        ),
      description: z
        .string()
        .optional()
        .describe(
          'Natural language theme description, e.g. "warm sunset colors with large rounded corners"',
        ),
      hue: z
        .number()
        .min(0)
        .max(360)
        .optional()
        .describe("Primary hue (0-360)"),
      chroma: z
        .number()
        .min(0)
        .max(0.4)
        .optional()
        .describe("Color saturation (0-0.4)"),
      lightness: z
        .number()
        .min(0)
        .max(1)
        .optional()
        .describe("Accent lightness (0-1)"),
      grayChroma: z
        .number()
        .min(0)
        .max(0.03)
        .optional()
        .describe("Gray tint saturation (0-0.03)"),
      radius: z.number().min(0).optional().describe("Border radius in px"),
      font: z.string().optional().describe("Font family name"),
    },
    { readOnlyHint: false, destructiveHint: false, openWorldHint: false },
    async ({
      sessionId,
      description: nlDescription,
      hue,
      chroma,
      lightness,
      grayChroma,
      radius,
      font,
    }) => {
      try {
        // Resolve base theme — from bridge or file store
        let baseTheme: ThemeParams;

        const bridgeAvailable = await useBridge();

        if (bridgeAvailable) {
          const client = getBridgeClient();
          const id = requireBridgeSessionId(sessionId, "design_theme");
          const state = await client.getSession(id);
          baseTheme = { ...state.theme };
        } else {
          const session = resolveSession(sessionId);
          baseTheme = { ...session.theme };
        }

        // Start with base theme
        let theme: ThemeParams = { ...baseTheme };

        // If NL description provided, parse it
        if (nlDescription) {
          const parsed = parseNaturalLanguage(nlDescription);

          // If a preset was detected, use it as base
          if (parsed.preset) {
            const preset = resolvePreset(parsed.preset);
            if (preset) {
              theme = { ...preset };
            }
          }

          // Merge NL-parsed values over base
          if (parsed.hue !== undefined) theme.hue = parsed.hue;
          if (parsed.chroma !== undefined) theme.chroma = parsed.chroma;
          if (parsed.grayChroma !== undefined)
            theme.grayChroma = parsed.grayChroma;
          if (parsed.radius !== undefined) theme.radius = parsed.radius;
          if (parsed.font !== undefined) theme.font = parsed.font;
        }

        // Explicit params always win
        if (hue !== undefined) theme.hue = hue;
        if (chroma !== undefined) theme.chroma = chroma;
        if (lightness !== undefined) theme.lightness = lightness;
        if (grayChroma !== undefined) theme.grayChroma = grayChroma;
        if (radius !== undefined) theme.radius = radius;
        if (font !== undefined) theme.font = font;

        // Generate CSS
        const css = generateThemeCSS(theme);

        // --- Bridge path ---
        if (bridgeAvailable) {
          const client = getBridgeClient();
          const id = requireBridgeSessionId(sessionId, "design_theme");

          return withPresence(client, id, "Updating theme", async () => {
            const idempotencyKey = crypto.randomUUID();
            await client.applyOps(id, {
              ops: [
                { op: "set_theme", theme },
                { op: "set_theme_css", css },
              ],
              agentId: "claude",
              idempotencyKey,
            });

            // Build human-readable description
            const parts: string[] = [];
            parts.push(`hue ${theme.hue}`);
            parts.push(`chroma ${theme.chroma}`);
            if (theme.lightness !== undefined) {
              parts.push(`lightness ${theme.lightness}`);
            }
            parts.push(`radius ${theme.radius}px`);
            if (theme.font) parts.push(`font "${theme.font}"`);

            await client
              .setPresence(id, {
                agentId: "claude",
                status: "done",
                summary: "Theme updated",
                name: "Claude",
              })
              .catch(() => {});

            return {
              content: [
                {
                  type: "text" as const,
                  text: JSON.stringify(
                    {
                      theme,
                      description: `Theme with ${parts.join(", ")}`,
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
        const store = getStore();
        store.updateTheme(session.id, theme, css);

        // Build human-readable description
        const parts: string[] = [];
        parts.push(`hue ${theme.hue}`);
        parts.push(`chroma ${theme.chroma}`);
        if (theme.lightness !== undefined) {
          parts.push(`lightness ${theme.lightness}`);
        }
        parts.push(`radius ${theme.radius}px`);
        if (theme.font) parts.push(`font "${theme.font}"`);

        const content: Array<{ type: "text"; text: string }> = [
          {
            type: "text" as const,
            text: JSON.stringify(
              {
                theme,
                description: `Theme with ${parts.join(", ")}`,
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
              text: `Error updating theme: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    },
  );
}
