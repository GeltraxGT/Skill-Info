import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { getComponentIndex, formatComponentList } from "../helpers.js";

export function register(server: McpServer): void {
  server.tool(
    "list_components",
    "List all available Prototyper UI components. **Start here** to discover component names, then use get_component for details. Use design_create to build with these components in a live preview.",
    {},
    { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
    async () => {
      try {
        const items = await getComponentIndex();
        const grouped = formatComponentList(items);

        // Include example counts when manifest data is available
        const richCount = items.filter((i) => i.docs?.examples).length;
        const richNote =
          richCount > 0
            ? `\n${richCount} components have example galleries — use \`get_component\` to see them.`
            : "";

        const text = [
          "# Prototyper UI Components\n",
          grouped,
          "---",
          `${items.length} components available.${richNote}`,
          "Use `get_component` to fetch full docs/source for any component.",
          "Install: `bunx @prototyperco/cli add <component...>`",
        ].join("\n");

        return { content: [{ type: "text" as const, text }] };
      } catch (error) {
        return {
          content: [
            {
              type: "text" as const,
              text: `Error fetching component list: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    },
  );
}
