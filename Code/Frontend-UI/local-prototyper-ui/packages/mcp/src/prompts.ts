import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { getComponentIndex, formatComponentList } from "./helpers.js";

export function registerPrompts(server: McpServer): void {
  // Prompt: design_workflow
  server.prompt(
    "design_workflow",
    "Best-practice workflow for creating and refining live Prototyper design sessions",
    {
      goal: z
        .string()
        .describe(
          'What to design, e.g. "a polished login page with social auth"',
        ),
    },
    async ({ goal }) => {
      return {
        messages: [
          {
            role: "user" as const,
            content: {
              type: "text" as const,
              text: [
                `Create and refine this live design: ${goal}`,
                "",
                "## Design Workflow",
                "- Start with `design_create` using `description` and optionally `template`.",
                "- Prefer `description` over sending a full initial spec unless you already have a complete layout.",
                "- For follow-up refinements, prefer `design_update` with compact `patches`.",
                "- Avoid full replacement `spec` updates for small edits because MCP clients may echo large payloads in transcripts.",
                "- Use `design_get` with `summary` when you need current context before planning patches.",
                "- Use `design_theme` for visual/style changes instead of editing the spec when possible.",
                "- Use `design_export` only after the session looks correct in preview.",
              ].join("\n"),
            },
          },
        ],
      };
    },
  );

  // Prompt: build_ui
  server.prompt(
    "build_ui",
    "Generate a UI component or page using Prototyper UI components",
    {
      description: z
        .string()
        .describe("What UI to build (e.g. 'a settings page with form fields')"),
    },
    async ({ description }) => {
      const items = await getComponentIndex();
      const componentList = formatComponentList(items);
      return {
        messages: [
          {
            role: "user" as const,
            content: {
              type: "text" as const,
              text: [
                `Build the following UI using Prototyper UI components:\n\n${description}`,
                "",
                "## Available Components\n",
                componentList,
                "## Instructions",
                "- Use Prototyper UI components (import from @/components/ui/)",
                "- Use `get_component` to fetch full docs and source for any component you need",
                "- Use `get_theme` to get CSS design tokens for consistent styling",
                "- For live design work, start with `design_create` and refine with `design_update` patches",
                "- Prefer patch-based updates over full spec replacement for small edits",
                "- Use Tailwind CSS v4 classes",
                "- Include proper TypeScript types",
              ].join("\n"),
            },
          },
        ],
      };
    },
  );

  // Prompt: review_usage
  server.prompt(
    "review_usage",
    "Review code for correct Prototyper UI component usage",
    { code: z.string().describe("The code to review") },
    async ({ code }) => {
      const items = await getComponentIndex();
      const componentList = formatComponentList(items);
      return {
        messages: [
          {
            role: "user" as const,
            content: {
              type: "text" as const,
              text: [
                `Review this code for correct Prototyper UI usage:\n\n\`\`\`tsx\n${code}\n\`\`\``,
                "",
                "## Available Components\n",
                componentList,
                "## What to check",
                "- Correct import paths (@/components/ui/)",
                "- Proper component API usage (props, variants, compound components)",
                "- Accessibility best practices",
                "- Consistent use of design tokens vs hardcoded values",
                "- Missing required props or incorrect prop types",
                "",
                "Use `get_component` to fetch full docs for any component you need to verify.",
              ].join("\n"),
            },
          },
        ],
      };
    },
  );
}
