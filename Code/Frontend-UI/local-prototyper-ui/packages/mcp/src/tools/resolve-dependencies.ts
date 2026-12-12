import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { getComponentIndex } from "../helpers.js";
import type { IndexItem } from "../types.js";

/**
 * Resolve transitive registryDependencies for a set of component names.
 * Returns a flat, deduplicated, topologically-ordered list.
 */
export function resolveTransitiveDeps(
  names: string[],
  index: IndexItem[],
): string[] {
  const byName = new Map<string, IndexItem>();
  for (const item of index) {
    byName.set(item.name, item);
  }

  const resolved = new Set<string>();
  const visiting = new Set<string>();

  function visit(name: string): void {
    if (resolved.has(name) || visiting.has(name)) return;
    visiting.add(name);

    const item = byName.get(name);
    if (item) {
      for (const dep of item.registryDependencies) {
        visit(dep);
      }
    }

    visiting.delete(name);
    resolved.add(name);
  }

  for (const name of names) {
    visit(name);
  }

  return Array.from(resolved);
}

export function register(server: McpServer): void {
  server.tool(
    "resolve_dependencies",
    "Resolve transitive registryDependencies for one or more Prototyper UI components. Returns a flat, deduplicated list of all components needed (including the requested ones).",
    {
      components: z
        .string()
        .describe("Component name(s), comma-separated (e.g. 'dialog,form')"),
    },
    {
      readOnlyHint: true,
      destructiveHint: false,
      openWorldHint: false,
    },
    async ({ components }) => {
      const COMPONENT_NAME_RE = /^[a-z][a-z0-9-]*$/;
      const names = components
        .split(",")
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);

      if (names.length === 0) {
        return {
          content: [
            {
              type: "text" as const,
              text: "No component names provided.",
            },
          ],
          isError: true,
        };
      }

      const invalidNames = names.filter((n) => !COMPONENT_NAME_RE.test(n));
      if (invalidNames.length > 0) {
        return {
          content: [
            {
              type: "text" as const,
              text: `Invalid component names: ${invalidNames.join(", ")}. Names must be lowercase kebab-case.`,
            },
          ],
          isError: true,
        };
      }

      try {
        const index = await getComponentIndex();
        const allNames = new Set(index.map((i) => i.name));

        const unknown = names.filter((n) => !allNames.has(n));
        if (unknown.length > 0) {
          return {
            content: [
              {
                type: "text" as const,
                text: `Unknown components: ${unknown.join(", ")}.\n\nAvailable: ${Array.from(allNames).join(", ")}`,
              },
            ],
            isError: true,
          };
        }

        const resolved = resolveTransitiveDeps(names, index);

        // Separate requested from transitive deps for clarity
        const requested = new Set(names);
        const transitive = resolved.filter((n) => !requested.has(n));

        const lines: string[] = [];
        lines.push(`# Dependency Resolution\n`);
        lines.push(`**Requested:** ${names.join(", ")}`);

        if (transitive.length > 0) {
          lines.push(`**Additional dependencies:** ${transitive.join(", ")}`);
        } else {
          lines.push(`**Additional dependencies:** none`);
        }

        lines.push(
          `\n**Full install list (${resolved.length}):** ${resolved.join(", ")}`,
        );
        lines.push(
          `\n\`\`\`bash\nbunx @prototyperco/cli add ${resolved.join(" ")}\n\`\`\``,
        );

        return {
          content: [{ type: "text" as const, text: lines.join("\n") }],
        };
      } catch (error) {
        return {
          content: [
            {
              type: "text" as const,
              text: `Error resolving dependencies: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    },
  );
}
