import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { ResourceTemplate } from "@modelcontextprotocol/sdk/server/mcp.js";
import { BASE_URL } from "./constants.js";
import { fetchWithCache } from "./cache.js";
import { getComponentNames, completeComponentName } from "./helpers.js";

export function registerResources(server: McpServer): void {
  // Static resource: design tokens
  server.resource(
    "design-tokens",
    "prototyper://tokens/css",
    {
      description:
        "Prototyper UI CSS design tokens (OKLCH colors, shadows, easings)",
    },
    async () => {
      try {
        return {
          contents: [
            {
              uri: "prototyper://tokens/css",
              text: await fetchWithCache(`${BASE_URL}/prototyper-tokens.css`),
              mimeType: "text/css",
            },
          ],
        };
      } catch (error) {
        return {
          contents: [
            {
              uri: "prototyper://tokens/css",
              text: `Error fetching design tokens: ${error instanceof Error ? error.message : String(error)}`,
              mimeType: "text/plain",
            },
          ],
        };
      }
    },
  );

  // Static resource: component index
  server.resource(
    "component-index",
    "prototyper://docs/index",
    {
      description:
        "Index of all Prototyper UI components and documentation pages",
    },
    async () => {
      try {
        return {
          contents: [
            {
              uri: "prototyper://docs/index",
              text: await fetchWithCache(`${BASE_URL}/llms.txt`),
              mimeType: "text/plain",
            },
          ],
        };
      } catch (error) {
        return {
          contents: [
            {
              uri: "prototyper://docs/index",
              text: `Error fetching component index: ${error instanceof Error ? error.message : String(error)}`,
              mimeType: "text/plain",
            },
          ],
        };
      }
    },
  );

  // Static resource: compose catalog
  server.resource(
    "compose-catalog",
    "prototyper://compose/catalog",
    {
      description:
        "Compose component catalog — JSON Schema for all available components",
    },
    async () => {
      try {
        return {
          contents: [
            {
              uri: "prototyper://compose/catalog",
              text: await fetchWithCache(`${BASE_URL}/compose/catalog.json`),
              mimeType: "application/json",
            },
          ],
        };
      } catch (error) {
        return {
          contents: [
            {
              uri: "prototyper://compose/catalog",
              text: `Error fetching compose catalog: ${error instanceof Error ? error.message : String(error)}`,
              mimeType: "text/plain",
            },
          ],
        };
      }
    },
  );

  // Dynamic resource template: per-component docs
  server.resource(
    "component-docs",
    new ResourceTemplate("prototyper://docs/components/{component}", {
      list: async () => {
        const names = await getComponentNames();
        return {
          resources: names.map((c) => ({
            uri: `prototyper://docs/components/${c}`,
            name: `${c} documentation`,
            description: `Full documentation for the ${c} component`,
            mimeType: "text/plain" as const,
          })),
        };
      },
      complete: {
        component: completeComponentName,
      },
    }),
    { description: "Documentation for a specific Prototyper UI component" },
    async (uri, { component }) => {
      try {
        return {
          contents: [
            {
              uri: uri.href,
              text: await fetchWithCache(`${BASE_URL}/llms/${component}`),
              mimeType: "text/plain",
            },
          ],
        };
      } catch (error) {
        return {
          contents: [
            {
              uri: uri.href,
              text: `Error fetching docs for "${component}": ${error instanceof Error ? error.message : String(error)}`,
              mimeType: "text/plain",
            },
          ],
        };
      }
    },
  );
}
