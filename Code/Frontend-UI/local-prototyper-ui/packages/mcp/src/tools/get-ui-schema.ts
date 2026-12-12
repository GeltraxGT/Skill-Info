import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { BASE_URL } from "../constants.js";
import { fetchWithCache } from "../cache.js";

export function register(server: McpServer): void {
  server.tool(
    "get_ui_schema",
    "Get the full JSON Schema for Compose specs. Use this for structured output mode with AI providers (OpenAI, Anthropic).",
    {},
    { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
    async () => {
      try {
        const text = await fetchWithCache(`${BASE_URL}/compose/schema.json`);
        return { content: [{ type: "text" as const, text }] };
      } catch (error) {
        return {
          content: [
            {
              type: "text" as const,
              text: `Error fetching compose schema: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    },
  );
}
