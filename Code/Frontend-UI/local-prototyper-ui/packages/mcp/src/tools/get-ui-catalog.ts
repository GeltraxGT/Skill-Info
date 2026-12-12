import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { BASE_URL } from "../constants.js";
import { fetchWithCache } from "../cache.js";

export function register(server: McpServer): void {
  server.tool(
    "get_ui_catalog",
    "Get the Compose component catalog as JSON Schema. Returns all available components with their props, events, and slots for AI-driven UI generation.",
    {},
    { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
    async () => {
      try {
        const catalog = await fetchWithCache(
          `${BASE_URL}/compose/catalog.json`,
        );
        return { content: [{ type: "text" as const, text: catalog }] };
      } catch (error) {
        return {
          content: [
            {
              type: "text" as const,
              text: `Error fetching compose catalog: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    },
  );
}
