import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { searchViaAPI, searchFallback } from "../search.js";

export function register(server: McpServer): void {
  server.tool(
    "search_docs",
    "Full-text search across all Prototyper UI documentation. Returns matched pages with highlighted excerpts. Use when you need to find components by topic or keyword.",
    {
      query: z
        .string()
        .max(500)
        .describe(
          "Search query (e.g. 'dark mode', 'form validation', 'dialog sheet')",
        ),
    },
    { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
    async ({ query }) => {
      try {
        const results = await searchViaAPI(query);
        if (results)
          return { content: [{ type: "text" as const, text: results }] };

        // Fallback: search llms.txt index only
        return {
          content: [
            { type: "text" as const, text: await searchFallback(query) },
          ],
        };
      } catch (error) {
        return {
          content: [
            {
              type: "text" as const,
              text: `Error searching docs: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    },
  );
}
