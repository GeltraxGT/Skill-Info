import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { completable } from "@modelcontextprotocol/sdk/server/completable.js";
import { z } from "zod";
import {
  getComponentIndex,
  getComponentNames,
  completeComponentNames,
} from "../helpers.js";

export function register(server: McpServer): void {
  server.tool(
    "get_install_command",
    "Get the CLI install command for Prototyper UI components. Returns the npx command with all options.",
    {
      components: completable(
        z
          .string()
          .max(500)
          .describe(
            "Component name(s), comma-separated (e.g. 'button,dialog,select')",
          ),
        completeComponentNames,
      ),
    },
    { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
    async ({ components }) => {
      const requested = components
        .split(",")
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);

      if (requested.length === 0) {
        return {
          content: [
            { type: "text" as const, text: "No component names provided." },
          ],
          isError: true,
        };
      }

      try {
        const allNames = await getComponentNames();
        const nameSet = new Set(allNames);

        const valid: string[] = [];
        const invalid: string[] = [];
        for (const name of requested) {
          if (nameSet.has(name)) {
            valid.push(name);
          } else {
            invalid.push(name);
          }
        }

        const lines: string[] = [];

        if (valid.length > 0) {
          lines.push(`bunx @prototyperco/cli add ${valid.join(" ")}`);
          lines.push("");
          lines.push("Options:");
          lines.push("  --force      Overwrite existing files");
          lines.push("  --dry-run    Preview changes without writing");
          lines.push(
            "  --dir <dir>  Target directory (default: ./components/ui)",
          );
        }

        // Resolve transitive registry dependencies
        if (valid.length > 0) {
          const index = await getComponentIndex();
          const indexMap = new Map(index.map((item) => [item.name, item]));
          const transitive = new Set<string>();
          for (const name of valid) {
            const item = indexMap.get(name);
            if (item) {
              for (const dep of item.registryDependencies) {
                if (!valid.includes(dep)) transitive.add(dep);
              }
            }
          }
          if (transitive.size > 0) {
            lines.push(
              `\nAuto-includes dependencies: ${[...transitive].join(", ")}`,
            );
          }
        }

        if (invalid.length > 0) {
          lines.push("");
          lines.push(
            `Unknown component${invalid.length > 1 ? "s" : ""}: ${invalid.join(", ")}`,
          );
          lines.push(`Available: ${allNames.join(", ")}`);
        }

        return {
          content: [{ type: "text" as const, text: lines.join("\n") }],
          isError: invalid.length > 0 && valid.length === 0,
        };
      } catch (error) {
        return {
          content: [
            {
              type: "text" as const,
              text: `Error: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    },
  );
}
