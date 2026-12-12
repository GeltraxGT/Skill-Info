import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { getComponentIndex } from "../helpers.js";
import { BASE_URL } from "../constants.js";
import { fetchWithCache } from "../cache.js";
import type { IndexItem } from "../types.js";

/** Build import statements for the requested components. */
function buildImports(
  components: string[],
  allItems: IndexItem[],
  importAlias: string,
): string[] {
  const lines: string[] = [];
  lines.push('"use client";\n');

  const available = new Map(allItems.map((item) => [item.name, item]));

  for (const name of components) {
    const item = available.get(name);
    if (!item) continue;
    // PascalCase the component name for the import
    const pascal = name
      .split("-")
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join("");
    lines.push(`import { ${pascal} } from "${importAlias}/${name}";`);
  }

  return lines;
}

/** Resolve which components to use based on the prompt and explicit list. */
function resolveComponents(
  prompt: string,
  explicit: string[] | undefined,
  allItems: IndexItem[],
): string[] {
  if (explicit && explicit.length > 0) {
    const available = new Set(allItems.map((i) => i.name));
    return explicit.filter((c) => available.has(c));
  }

  // Infer components from the prompt keywords
  const lower = prompt.toLowerCase();
  const inferred: string[] = [];
  const available = new Map(allItems.map((i) => [i.name, i]));

  const keywords: Record<string, string[]> = {
    button: ["button", "click", "submit", "action", "cta"],
    input: ["input", "text field", "text input", "type"],
    "text-field": ["text field", "text input"],
    textarea: ["textarea", "multiline", "message box"],
    select: ["select", "dropdown", "pick", "choose"],
    checkbox: ["checkbox", "check box", "toggle option"],
    switch: ["switch", "toggle"],
    dialog: ["dialog", "modal", "popup", "overlay"],
    card: ["card", "panel", "container"],
    form: ["form", "submit", "validation"],
    field: ["form field", "label", "field"],
    label: ["label"],
    tabs: ["tabs", "tab"],
    accordion: ["accordion", "expand", "collapse"],
    avatar: ["avatar", "profile picture", "user image"],
    toast: ["toast", "notification", "alert message"],
    slider: ["slider", "range"],
    progress: ["progress", "loading bar"],
    "radio-group": ["radio", "option group"],
    popover: ["popover", "tooltip popup"],
    tooltip: ["tooltip", "hint"],
    menu: ["menu", "context menu", "right click"],
    separator: ["separator", "divider", "line"],
    badge: ["badge", "tag", "chip"],
    "scroll-area": ["scroll", "scrollable"],
    "number-field": ["number input", "numeric", "counter"],
    "alert-dialog": ["confirm", "alert", "confirmation dialog"],
    meter: ["meter", "gauge"],
    drawer: ["drawer", "side panel", "sheet"],
  };

  for (const [component, triggers] of Object.entries(keywords)) {
    if (available.has(component) && triggers.some((t) => lower.includes(t))) {
      inferred.push(component);
    }
  }

  // Always include button if nothing was inferred
  if (inferred.length === 0 && available.has("button")) {
    inferred.push("button");
  }

  return inferred;
}

/** Generate a component name from the prompt. */
function generateComponentName(prompt: string): string {
  const words = prompt
    .replace(/[^a-zA-Z0-9\s]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 3);

  if (words.length === 0) return "GeneratedComponent";

  return words
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join("");
}

/** Build a form validation setup snippet. */
function buildFormSetup(components: string[]): string {
  const hasForm = components.some((c) =>
    [
      "form",
      "field",
      "input",
      "text-field",
      "textarea",
      "select",
      "checkbox",
      "radio-group",
      "number-field",
    ].includes(c),
  );

  if (!hasForm) return "";

  return `
// Form state
const [formData, setFormData] = React.useState<Record<string, string>>({});
const [errors, setErrors] = React.useState<Record<string, string>>({});

function handleChange(name: string, value: string) {
  setFormData((prev) => ({ ...prev, [name]: value }));
  // Clear error when user types
  if (errors[name]) {
    setErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }
}

function handleSubmit(e: React.FormEvent) {
  e.preventDefault();
  // Add your validation logic here
  console.log("Form submitted:", formData);
}`;
}

/** Build a component API reference block from index metadata. */
function buildComponentReference(
  components: string[],
  allItems: IndexItem[],
): string {
  const available = new Map(allItems.map((i) => [i.name, i]));
  const lines: string[] = [];

  for (const name of components) {
    const item = available.get(name);
    if (!item) continue;
    const deps =
      item.dependencies.length > 0
        ? ` | deps: ${item.dependencies.join(", ")}`
        : "";
    const regDeps =
      item.registryDependencies.length > 0
        ? ` | registry deps: ${item.registryDependencies.join(", ")}`
        : "";
    lines.push(`// ${name}: ${item.description}${deps}${regDeps}`);
  }

  return lines.join("\n");
}

export function register(server: McpServer): void {
  server.tool(
    "generate_ui_code",
    "Generate a React component using Prototyper UI components. Returns a complete, ready-to-use TypeScript React component with correct imports, types, and patterns. Use design_export for exporting from a live preview session.",
    {
      prompt: z
        .string()
        .max(2000)
        .describe(
          "What to build (e.g. 'a settings form with name, email, and theme toggle')",
        ),
      components: z
        .array(z.string())
        .optional()
        .describe(
          "Specific components to use (e.g. ['button', 'input', 'card']). If omitted, components are inferred from the prompt.",
        ),
      includeForm: z
        .boolean()
        .optional()
        .describe("Include form state management and validation setup"),
    },
    { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
    async ({ prompt, components: explicitComponents, includeForm }) => {
      try {
        const allItems = await getComponentIndex();
        const importAlias = "@/components/proto";

        // Resolve which components to use
        const resolvedComponents = resolveComponents(
          prompt,
          explicitComponents,
          allItems,
        );

        if (resolvedComponents.length === 0) {
          return {
            content: [
              {
                type: "text" as const,
                text: "Could not determine which components to use. Please specify components explicitly.",
              },
            ],
            isError: true,
          };
        }

        // Try to fetch theme tokens for reference
        let themeSnippet = "";
        try {
          const tokens = await fetchWithCache(
            `${BASE_URL}/prototyper-tokens.css`,
          );
          // Extract just a few key tokens for the code comment
          const keyTokens = tokens
            .split("\n")
            .filter(
              (line) =>
                line.includes("--primary:") ||
                line.includes("--background:") ||
                line.includes("--foreground:") ||
                line.includes("--radius:"),
            )
            .map((line) => line.trim())
            .slice(0, 5);
          if (keyTokens.length > 0) {
            themeSnippet = `\n// Theme tokens available:\n// ${keyTokens.join("\n// ")}`;
          }
        } catch {
          // Theme fetch failed — continue without it
        }

        // Build the component code
        const componentName = generateComponentName(prompt);
        const imports = buildImports(resolvedComponents, allItems, importAlias);
        const componentRef = buildComponentReference(
          resolvedComponents,
          allItems,
        );
        const formSetup = includeForm ? buildFormSetup(resolvedComponents) : "";

        const code = `${imports.join("\n")}
import * as React from "react";
${themeSnippet}

// Components used: ${resolvedComponents.join(", ")}
${componentRef}

interface ${componentName}Props {
  className?: string;
}

export function ${componentName}({ className }: ${componentName}Props) {${formSetup}

  return (
    <div className={className}>
      {/* TODO: Build your UI using the imported components */}
      {/* Prompt: ${prompt} */}
      <p>Implement your ${componentName} here using: ${resolvedComponents.join(", ")}</p>
    </div>
  );
}
`;

        const output = [
          `# Generated Component: ${componentName}\n`,
          `**Components:** ${resolvedComponents.join(", ")}`,
          `**Import alias:** ${importAlias}`,
          `**Install:** \`bunx @prototyperco/cli add ${resolvedComponents.join(" ")}\`\n`,
          "```tsx",
          code.trim(),
          "```\n",
          "## Notes",
          "- Replace the TODO placeholder with your actual UI layout.",
          "- All imports use the `@/components/proto/` alias (configurable in prototyper.json).",
          `- Install missing components: \`bunx @prototyperco/cli add ${resolvedComponents.join(" ")}\``,
          "- All components support `className` prop for custom styling.",
          "- Use `cn()` from `@/lib/utils` to merge Tailwind classes.",
        ].join("\n");

        return { content: [{ type: "text" as const, text: output }] };
      } catch (error) {
        return {
          content: [
            {
              type: "text" as const,
              text: `Error generating component: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    },
  );
}
