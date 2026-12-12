import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { getStore } from "../session/shared.js";
import {
  resolveSession,
  toPascalCase,
  generateComponentCode,
  requireBridgeSessionId,
} from "./design-helpers.js";
import { generateThemeCSS } from "../theme/generate.js";
import {
  getBridgeClient,
  useBridge,
  appendBridgeHint,
} from "../bridge/client.js";

export function register(server: McpServer): void {
  server.tool(
    "design_close",
    "Close a design session. Optionally export the design before closing.",
    {
      sessionId: z
        .string()
        .optional()
        .describe(
          "Session id for this design session. In file-backed mode, omitting it uses the local active session.",
        ),
      exportFirst: z
        .boolean()
        .optional()
        .default(false)
        .describe("If true, export the design as React code before closing"),
    },
    { readOnlyHint: false, destructiveHint: true, openWorldHint: false },
    async ({ sessionId, exportFirst }) => {
      try {
        const shouldExport = exportFirst ?? false;

        // --- Bridge path ---
        if (await useBridge()) {
          const client = getBridgeClient();
          const id = requireBridgeSessionId(sessionId, "design_close");

          let exported: { code: string; themeCSS: string } | undefined;

          if (shouldExport) {
            const state = await client.getSession(id);
            const name = toPascalCase(state.meta.name);
            const code = generateComponentCode(
              state.spec,
              name,
              "@/components/proto",
            );
            const themeCSS = state.themeCSS || generateThemeCSS(state.theme);
            exported = { code, themeCSS };
          }

          // Signal closing presence before actually closing
          await client
            .setPresence(id, {
              agentId: "claude",
              status: "done",
              summary: "Session closed",
              name: "Claude",
            })
            .catch(() => {});

          await client.closeSession(id);

          const result: Record<string, unknown> = {
            closed: true,
            source: "bridge",
          };
          if (exported) {
            result.exported = exported;
          }

          return {
            content: [
              {
                type: "text" as const,
                text: JSON.stringify(result, null, 2),
              },
            ],
          };
        }

        // --- File-based fallback ---
        const session = resolveSession(sessionId);
        const store = getStore();

        let exported: { code: string; themeCSS: string } | undefined;

        if (shouldExport) {
          const name = toPascalCase(session.name);
          const code = generateComponentCode(
            session.spec,
            name,
            "@/components/proto",
          );
          const themeCSS = session.themeCSS || generateThemeCSS(session.theme);
          exported = { code, themeCSS };
        }

        store.close(session.id);

        const result: Record<string, unknown> = { closed: true };
        if (exported) {
          result.exported = exported;
        }

        const content: Array<{ type: "text"; text: string }> = [
          {
            type: "text" as const,
            text: JSON.stringify(result, null, 2),
          },
        ];

        return { content: appendBridgeHint(content, false) };
      } catch (error) {
        return {
          content: [
            {
              type: "text" as const,
              text: `Error closing session: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    },
  );
}
