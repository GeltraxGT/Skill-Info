import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { getStore } from "../session/shared.js";
import { useBridge, appendBridgeHint } from "../bridge/client.js";

export function register(server: McpServer): void {
  server.tool(
    "design_list",
    "List local file-backed design sessions. Hosted Live Canvas sessions are intentionally not discoverable; use a sessionId or preview URL from design_create.",
    {},
    { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
    async () => {
      try {
        // --- Bridge path ---
        if (await useBridge()) {
          return {
            content: [
              {
                type: "text" as const,
                text: JSON.stringify(
                  {
                    sessions: [],
                    source: "bridge",
                    note: "Hosted Live Canvas sessions are not discoverable. Use design_create to start a session, or design_get/design_extract with a known sessionId or preview URL.",
                  },
                  null,
                  2,
                ),
              },
            ],
          };
        }

        // --- File-based fallback ---
        const store = getStore();
        const sessions = store.list();
        const active = store.getActive();

        const result = {
          sessions: sessions.map((s) => ({
            id: s.id,
            name: s.name,
            revision: s.revision,
            componentCount: Object.keys(s.spec.elements).length,
            createdAt: s.createdAt,
            updatedAt: s.updatedAt,
            isActive: active?.id === s.id,
          })),
          activeSessionId: active?.id ?? null,
        };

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
              text: `Error listing sessions: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    },
  );
}
