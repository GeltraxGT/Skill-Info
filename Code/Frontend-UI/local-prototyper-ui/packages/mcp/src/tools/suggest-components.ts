import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

/** Pattern definitions: regex to match in source code → component suggestion. */
const PATTERNS: Array<{
  regex: RegExp;
  component: string;
  reason: string;
}> = [
  {
    regex: /<form[\s>]/,
    component: "form",
    reason:
      "Raw <form> element detected — use the Form component for validation and accessibility",
  },
  {
    regex: /<input[\s/>]/,
    component: "input",
    reason:
      "Raw <input> element detected — use the Input component for consistent styling and focus rings",
  },
  {
    regex:
      /useState.*(?:modal|isOpen|showDialog)|(?:modal|isOpen|showDialog).*useState/,
    component: "dialog",
    reason:
      "Modal state pattern detected — use the Dialog component for accessible overlays",
  },
  {
    regex: /from\s+["']sonner["']/,
    component: "toast",
    reason:
      "Direct sonner import — use the Toast wrapper for themed notifications",
  },
  {
    regex: /<select[\s>]/,
    component: "select",
    reason:
      "Raw <select> element — use the Select component for styled dropdowns",
  },
  {
    regex: /<textarea[\s>]/,
    component: "textarea",
    reason:
      "Raw <textarea> element — use the Textarea component for consistent styling",
  },
  {
    regex: /type=["']checkbox["']/,
    component: "checkbox",
    reason:
      "Raw checkbox input — use the Checkbox component for animated, accessible checkboxes",
  },
  {
    regex: /type=["']radio["']/,
    component: "radio-group",
    reason:
      "Raw radio input — use the RadioGroup component for accessible option groups",
  },
];

export function register(server: McpServer): void {
  server.tool(
    "suggest_components",
    "Analyze source code and suggest Prototyper UI components that could replace raw HTML elements or common patterns. Pass code snippets or file contents to get recommendations.",
    {
      code: z
        .string()
        .max(50000)
        .describe(
          "Source code to analyze (can be a single file or multiple files concatenated)",
        ),
    },
    { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
    async ({ code }) => {
      const suggestions: Array<{
        component: string;
        reason: string;
      }> = [];
      const seen = new Set<string>();

      for (const pattern of PATTERNS) {
        if (pattern.regex.test(code) && !seen.has(pattern.component)) {
          seen.add(pattern.component);
          suggestions.push({
            component: pattern.component,
            reason: pattern.reason,
          });
        }
      }

      if (suggestions.length === 0) {
        return {
          content: [
            {
              type: "text" as const,
              text: "No component suggestions found. The code doesn't contain patterns that map to Prototyper UI components.",
            },
          ],
        };
      }

      const lines = [
        `# Component Suggestions\n`,
        `Found ${suggestions.length} suggestion${suggestions.length === 1 ? "" : "s"}:\n`,
        ...suggestions.map((s) => `- **${s.component}**: ${s.reason}`),
        "",
        `## Install`,
        `\`\`\`bash`,
        `bunx @prototyperco/cli add ${suggestions.map((s) => s.component).join(" ")}`,
        `\`\`\``,
      ];

      return {
        content: [{ type: "text" as const, text: lines.join("\n") }],
      };
    },
  );
}
