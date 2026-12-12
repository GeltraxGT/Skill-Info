import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { BASE_URL, USER_AGENT } from "../constants.js";

export function register(server: McpServer): void {
  server.tool(
    "validate_ui_spec",
    "Validate a Compose spec against the component catalog. Returns validation issues and optionally an auto-fixed spec. Use design_update to apply a validated spec to a live preview.",
    {
      spec: z
        .string()
        .max(10000)
        .describe("JSON string of the spec to validate"),
      autofix: z
        .boolean()
        .optional()
        .describe("If true, return auto-fixed spec alongside issues"),
    },
    { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
    async ({ spec, autofix }) => {
      let parsed: unknown;
      try {
        parsed = JSON.parse(spec);
      } catch (e) {
        return {
          content: [
            {
              type: "text" as const,
              text: `Invalid JSON in spec: ${e instanceof Error ? e.message : String(e)}. Make sure the spec is a valid JSON string.`,
            },
          ],
          isError: true,
        };
      }

      try {
        const response = await fetch(`${BASE_URL}/compose/validate`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "User-Agent": USER_AGENT,
          },
          signal: AbortSignal.timeout(10_000),
          body: JSON.stringify({ spec: parsed, autofix }),
        });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        const result = await response.json();
        return {
          content: [
            { type: "text" as const, text: JSON.stringify(result, null, 2) },
          ],
        };
      } catch (error) {
        return {
          content: [
            {
              type: "text" as const,
              text: `Error validating spec: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    },
  );
}
