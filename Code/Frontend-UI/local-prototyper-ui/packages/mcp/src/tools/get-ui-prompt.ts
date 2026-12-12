import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { BASE_URL } from "../constants.js";
import { fetchWithCache } from "../cache.js";

export function register(server: McpServer): void {
  server.tool(
    "get_ui_prompt",
    "Get the pre-built system prompt for Compose generation. AI models can use this prompt to understand how to generate streaming UI specs using Prototyper UI components.",
    {
      mode: z
        .enum(["generate", "chat"])
        .optional()
        .describe(
          "Prompt mode: 'generate' for JSONL-only output, 'chat' for conversational + fenced specs. Default: generate",
        ),
    },
    { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
    async ({ mode }) => {
      try {
        const url = mode
          ? `${BASE_URL}/compose/prompt.txt?mode=${mode}`
          : `${BASE_URL}/compose/prompt.txt`;
        const prompt = await fetchWithCache(url);
        return { content: [{ type: "text" as const, text: prompt }] };
      } catch (error) {
        return {
          content: [
            {
              type: "text" as const,
              text: `Error fetching compose prompt: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    },
  );
}
