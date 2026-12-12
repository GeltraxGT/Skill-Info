import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import {
  findLocalConfig,
  readLocalManifest,
  readLocalComponent,
  isCustomized,
} from "../local-config.js";

/**
 * Format installed components into a readable list.
 */
function formatInstalledList(
  manifest: ReturnType<typeof readLocalManifest>,
  protoDir: string,
): string {
  const entries = Object.entries(manifest.installed);
  if (entries.length === 0) {
    return "No components installed.";
  }

  const lines: string[] = [];
  lines.push(`# Installed Components (${entries.length})\n`);

  for (const [name, entry] of entries) {
    const localContent = readLocalComponent(protoDir, name);
    let status = "installed";
    if (localContent && isCustomized(localContent, entry)) {
      status = "CUSTOMIZED";
    } else if (!localContent) {
      status = "MISSING";
    }

    const statusTag =
      status === "CUSTOMIZED"
        ? " [CUSTOMIZED]"
        : status === "MISSING"
          ? " [MISSING]"
          : "";
    lines.push(`- **${name}** v${entry.version}${statusTag}`);
  }

  return lines.join("\n");
}

export function register(server: McpServer): void {
  server.tool(
    "get_local_components",
    "List components installed in the current project with their customization status. Reads prototyper-manifest.json from the project root.",
    {},
    {
      readOnlyHint: true,
      destructiveHint: false,
      openWorldHint: false,
    },
    async () => {
      try {
        const config = findLocalConfig(process.cwd());
        if (!config) {
          return {
            content: [
              {
                type: "text" as const,
                text: "No prototyper.json found. Run `bunx @prototyperco/cli init` to set up the project.",
              },
            ],
          };
        }

        const manifest = readLocalManifest(config.projectRoot);
        const entries = Object.entries(manifest.installed);

        if (entries.length === 0) {
          return {
            content: [
              {
                type: "text" as const,
                text: "No components installed yet. Use `bunx @prototyperco/cli add <component>` to install components.",
              },
            ],
          };
        }

        const text = formatInstalledList(manifest, config.protoDir);
        return { content: [{ type: "text" as const, text }] };
      } catch (error) {
        return {
          content: [
            {
              type: "text" as const,
              text: `Error reading local components: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    },
  );
}
