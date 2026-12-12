import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { getBridgeClient, useBridge } from "../bridge/client.js";

export function register(server: McpServer): void {
  server.tool(
    "design_templates",
    "List available pre-built design templates. Each template is a complete UI spec that can be used with design_create.",
    {},
    { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
    async () => {
      try {
        if (!(await useBridge())) {
          return {
            content: [
              {
                type: "text" as const,
                text: "Bridge server is not running. Start it with: bunx prototyper-bridge",
              },
            ],
            isError: true,
          };
        }

        const client = getBridgeClient();
        const result = await client.getTemplates();

        return {
          content: [
            {
              type: "text" as const,
              text: JSON.stringify(
                {
                  templates: result.templates,
                  hint: 'Use design_create with the template parameter (e.g. template: "landing-page") to create a session from a template.',
                },
                null,
                2,
              ),
            },
          ],
        };
      } catch (error) {
        return {
          content: [
            {
              type: "text" as const,
              text: `Error listing templates: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    },
  );
}
