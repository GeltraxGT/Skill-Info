// =============================================================================
// Prompt Generation — @prototyperco/compose
// =============================================================================

import { z } from "zod";
import type {
  Catalog,
  PromptOptions,
  PromptContext,
  ComponentDefinition,
  EventDefinition,
  SlotDefinition,
} from "./types";
import type { Spec } from "../core/types";
import { matchPatterns } from "./patterns";
import { formatAlternatives } from "./alternatives";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Format a Zod schema into a concise human-readable string for prompts.
 * Handles objects, enums, optionals, arrays, and primitives.
 */
export function formatZodSchema(schema: z.ZodType): string {
  try {
    const jsonSchema = z.toJSONSchema(schema) as Record<string, unknown>;
    return formatJsonSchema(jsonSchema);
  } catch {
    return "{}";
  }
}

function formatJsonSchema(schema: Record<string, unknown>): string {
  if (schema.type === "object" && schema.properties) {
    const props = schema.properties as Record<string, Record<string, unknown>>;
    const required = (schema.required as string[]) ?? [];
    const parts: string[] = [];

    for (const [key, prop] of Object.entries(props)) {
      const isRequired = required.includes(key);
      const desc = prop.description ? ` // ${prop.description}` : "";
      const typeStr = formatPropertyType(prop);
      parts.push(`${key}${isRequired ? "" : "?"}: ${typeStr}${desc}`);
    }

    return `{ ${parts.join(", ")} }`;
  }

  return JSON.stringify(schema);
}

function formatPropertyType(prop: Record<string, unknown>): string {
  if (prop.enum) {
    return (prop.enum as unknown[]).map((v) => JSON.stringify(v)).join(" | ");
  }
  if (prop.type === "array") {
    const items = prop.items as Record<string, unknown> | undefined;
    return items ? `${formatPropertyType(items)}[]` : "unknown[]";
  }
  if (prop.type === "object" && prop.properties) {
    return formatJsonSchema(prop as Record<string, unknown>);
  }
  if (prop.anyOf || prop.oneOf) {
    const variants = (prop.anyOf ?? prop.oneOf) as Record<string, unknown>[];
    return variants.map(formatPropertyType).join(" | ");
  }
  if (typeof prop.type === "string") {
    return prop.type;
  }
  return "unknown";
}

// ---------------------------------------------------------------------------
// Event & Slot Helpers (handle both legacy string[] and structured formats)
// ---------------------------------------------------------------------------

/**
 * Normalize events to a consistent string representation for prompts.
 * Handles both legacy string[] and structured EventDefinition[].
 */
function formatEvents(
  events: string[] | EventDefinition[] | undefined,
): string {
  if (!events || events.length === 0) return "";
  if (typeof events[0] === "string") {
    // Legacy format
    return ` [events: ${(events as string[]).join(", ")}]`;
  }
  // Structured format — show name(payload)
  const structured = events as EventDefinition[];
  const parts = structured.map((e) =>
    e.payload ? `${e.name}(${e.payload})` : e.name,
  );
  return ` [events: ${parts.join(", ")}]`;
}

/**
 * Normalize slots to a consistent string representation for prompts.
 * Handles both legacy string[] and structured Record<string, SlotDefinition>.
 */
function formatSlots(
  slots: string[] | Record<string, SlotDefinition> | undefined,
): string {
  if (!slots) return "";
  if (Array.isArray(slots)) {
    return slots.length > 0 ? ` [slots: ${slots.join(", ")}]` : "";
  }
  const names = Object.keys(slots);
  return names.length > 0 ? ` [slots: ${names.join(", ")}]` : "";
}

/**
 * Format a component definition into prompt lines.
 */
function formatComponentLines(
  name: string,
  def: ComponentDefinition,
  includeNegativeGuidance: boolean,
): string[] {
  const lines: string[] = [];
  const propsStr = formatZodSchema(def.props);
  const slotsStr = formatSlots(def.slots);
  const eventsStr = formatEvents(def.events);
  const descStr = def.description ? ` — ${def.description}` : "";
  const usageStr = def.usageContext?.whenToUse
    ? ` | When: ${def.usageContext.whenToUse}`
    : "";

  const altsStr = formatAlternatives(name);
  const altsLine = altsStr ? ` | ${altsStr}` : "";

  lines.push(
    `- ${name}: ${propsStr}${descStr}${slotsStr}${eventsStr}${usageStr}${altsLine}`,
  );

  if (includeNegativeGuidance && def.negativeGuidance) {
    lines.push(`  Do NOT: ${def.negativeGuidance}`);
  }

  if (def.compoundStructure) {
    const cs = def.compoundStructure;
    const children = [
      ...(cs.requiredChildren ?? []),
      ...(cs.optionalChildren ?? []),
    ].join(", ");
    if (children) {
      lines.push(`  Structure: ${children}`);
    }
    lines.push(`  Example: ${cs.example.split("\n")[0]}...`);
  }

  return lines;
}

/**
 * Select a subset of components for negative guidance rotation.
 * Uses a deterministic seed to pick max N components.
 */
function selectNegativeGuidanceComponents(
  componentNames: string[],
  components: Record<string, ComponentDefinition>,
  max: number,
): Set<string> {
  const withGuidance = componentNames.filter(
    (n) => components[n]?.negativeGuidance,
  );
  if (withGuidance.length <= max) return new Set(withGuidance);

  // Deterministic rotation based on current hour (changes every hour)
  const seed = Math.floor(Date.now() / 3600000);
  const selected = new Set<string>();
  for (let i = 0; i < max; i++) {
    const idx = (seed + i * 7) % withGuidance.length;
    selected.add(withGuidance[idx]!);
  }
  return selected;
}

/**
 * Get example props from a component definition.
 * Uses the explicit example if provided, otherwise builds a minimal one from
 * the JSON schema.
 */
function getExampleProps(def: {
  props: z.ZodType;
  example?: Record<string, unknown>;
}): Record<string, unknown> {
  if (def.example) return def.example;

  try {
    const jsonSchema = z.toJSONSchema(def.props) as Record<string, unknown>;
    if (jsonSchema.type !== "object" || !jsonSchema.properties) return {};

    const props = jsonSchema.properties as Record<
      string,
      Record<string, unknown>
    >;
    const required = (jsonSchema.required as string[]) ?? [];
    const result: Record<string, unknown> = {};

    for (const [key, prop] of Object.entries(props)) {
      if (!required.includes(key)) continue;
      if (prop.enum) {
        result[key] = (prop.enum as unknown[])[0];
      } else if (prop.type === "string") {
        result[key] = key;
      } else if (prop.type === "number") {
        result[key] = 0;
      } else if (prop.type === "boolean") {
        result[key] = false;
      }
    }
    return result;
  } catch {
    return {};
  }
}

// ---------------------------------------------------------------------------
// System Prompt
// ---------------------------------------------------------------------------

/**
 * Generate a complete system prompt for AI models describing the spec format,
 * available components, actions, dynamic values, and streaming output format.
 */
export function buildSystemPrompt(
  catalog: Catalog,
  options?: PromptOptions,
): string {
  const lines: string[] = [];

  const intro =
    options?.system ??
    "You are a UI generator that outputs JSON. You generate user interfaces by producing a flat UI spec in JSONL (streaming JSON Patch) format.";
  lines.push(intro);
  lines.push("");

  // Output format
  lines.push("OUTPUT FORMAT (JSONL, RFC 6902 JSON Patch):");
  lines.push(
    "Output JSONL (one JSON object per line) using RFC 6902 JSON Patch operations to build a UI tree.",
  );
  lines.push(
    "Each line is a JSON patch operation (add, remove, replace). Start with /root, then stream /elements and /state patches interleaved so the UI fills in progressively.",
  );
  lines.push("");

  // Build example using actual catalog components
  const cn = catalog.componentNames();
  const comp1 = cn[0] ?? "Container";
  const comp2 = cn.length > 1 ? cn[1]! : comp1;
  const comp1Def = catalog.components[comp1];
  const comp2Def = catalog.components[comp2];
  const comp1Props = comp1Def ? getExampleProps(comp1Def) : {};
  const comp2Props = comp2Def ? getExampleProps(comp2Def) : {};

  lines.push("Example output (each line is a separate JSON object):");
  lines.push("");

  const example = [
    JSON.stringify({ op: "add", path: "/root", value: "main" }),
    JSON.stringify({
      op: "add",
      path: "/elements/main",
      value: {
        type: comp1,
        props: comp1Props,
        children: ["child-1", "list"],
      },
    }),
    JSON.stringify({
      op: "add",
      path: "/elements/child-1",
      value: { type: comp2, props: comp2Props, children: [] },
    }),
    JSON.stringify({
      op: "add",
      path: "/elements/list",
      value: {
        type: comp1,
        props: comp1Props,
        repeat: { source: "/items", itemKey: "id" },
        children: ["item"],
      },
    }),
    JSON.stringify({
      op: "add",
      path: "/elements/item",
      value: {
        type: comp2,
        props: { ...comp2Props },
        children: [],
      },
    }),
    JSON.stringify({ op: "add", path: "/state/items", value: [] }),
    JSON.stringify({
      op: "add",
      path: "/state/items/0",
      value: { id: "1", title: "First Item" },
    }),
  ].join("\n");

  lines.push(example);
  lines.push("");

  // Spec format
  lines.push("SPEC FORMAT:");
  lines.push("The spec is a flat map of UI elements with a root key:");
  lines.push('- root: string key pointing to the root element (e.g., "main")');
  lines.push(
    "- elements: flat map of element keys to element objects (NOT nested)",
  );
  lines.push("- state: optional object with initial state values");
  lines.push("");
  lines.push("Each element has:");
  lines.push("- type: component type from the catalog");
  lines.push("- props: component props (may contain dynamic expressions)");
  lines.push(
    "- children?: array of element keys (flat references, not nested)",
  );
  lines.push("- visible?: visibility condition");
  lines.push("- on?: event-to-action bindings");
  lines.push("- repeat?: { source, itemKey } for list rendering");
  lines.push(
    "- watch?: state-path-to-action map — fires action(s) when a watched state path changes",
  );
  lines.push("");

  // State section
  lines.push("STATE:");
  lines.push(
    "Specs include a /state field to seed the state model. Use state for dynamic data displayed in the UI.",
  );
  lines.push(
    "CRITICAL: You MUST include state patches whenever your UI displays data via $state, $bindState, $bindItem, $item, or $index expressions, or uses repeat to iterate over arrays.",
  );
  lines.push(
    "Stream state progressively — output one patch per array item instead of one giant blob.",
  );
  lines.push("");

  // Dynamic values
  lines.push("DYNAMIC VALUES:");
  lines.push("Props can use dynamic expressions instead of literal values:");
  lines.push(
    '- { "$state": "/path" } — read a value from global state by JSON Pointer',
  );
  lines.push(
    '- { "$bindState": "/path" } — two-way binding to global state (for inputs)',
  );
  lines.push(
    '- { "$item": "field" } — read a field from the current repeat item',
  );
  lines.push(
    '- { "$bindItem": "field" } — two-way binding to a repeat item field',
  );
  lines.push('- { "$index": true } — current repeat index (zero-based)');
  lines.push(
    '- { "$cond": <condition>, "$then": value, "$else": value } — conditional value',
  );
  lines.push(
    '- { "$template": "Hello ${/name}!" } — string interpolation with state references',
  );
  lines.push(
    '- { "$computed": "fnName", "args": { ... } } — call a registered computed function',
  );
  lines.push("");

  // Repeat / dynamic lists
  lines.push("DYNAMIC LISTS (repeat field):");
  lines.push(
    'Any element can have a top-level "repeat" field to render its children once per item in a state array:',
  );
  lines.push('  { "repeat": { "source": "/arrayPath", "itemKey": "id" } }');
  lines.push(
    'Inside children of a repeated element, use { "$item": "field" } to read from the current item, { "$index": true } for the index, and { "$bindItem": "field" } for two-way binding.',
  );
  lines.push(
    "ALWAYS use repeat for lists backed by state arrays. NEVER hardcode individual elements per item.",
  );
  lines.push("");

  // Visibility conditions
  lines.push("VISIBILITY CONDITIONS:");
  lines.push(
    'Elements can have an optional "visible" field (top-level, sibling of type/props/children) to conditionally show/hide:',
  );
  lines.push('- { "$state": "/path" } — visible when state is truthy');
  lines.push(
    '- { "$state": "/path", "not": true } — visible when state is falsy',
  );
  lines.push(
    '- { "$state": "/path", "eq": "value" } — visible when state equals value',
  );
  lines.push(
    '- { "$state": "/path", "neq": "value" } — visible when state does not equal value',
  );
  lines.push(
    '- { "$state": "/path", "gt": N } / "gte" / "lt" / "lte" — numeric comparisons',
  );
  lines.push("");

  // Events & actions
  lines.push("EVENTS (the `on` field):");
  lines.push(
    'Elements can have an optional "on" field (top-level) to bind events to actions:',
  );
  lines.push(
    '  { "on": { "click": { "action": "actionName", "params": { ... } } } }',
  );
  lines.push(
    "Events support both single action binding and array of action bindings:",
  );
  lines.push('  Single: { "on": { "click": { "action": "doSomething" } } }');
  lines.push(
    '  Multiple: { "on": { "click": [{ "action": "first" }, { "action": "second", "params": { ... } }] } }',
  );
  lines.push("When using an array, actions execute in order.");
  lines.push(
    "IMPORTANT: Do NOT put action/actionParams inside props. Always use the top-level `on` field.",
  );
  lines.push(
    "Action bindings can include a `confirm` field to show a confirmation dialog before executing:",
  );
  lines.push(
    '  { "action": "delete", "confirm": { "title": "Are you sure?", "message": "This cannot be undone", "variant": "destructive" } }',
  );
  lines.push(
    '  Confirm options: title (required), message?, confirmLabel?, cancelLabel?, variant? ("default" | "destructive")',
  );
  lines.push("");

  // Watch
  lines.push("WATCH (the `watch` field):");
  lines.push(
    'Elements can have an optional "watch" field (top-level) that maps state paths to action binding(s) fired when the value at that path changes:',
  );
  lines.push(
    '  { "watch": { "/count": { "action": "validate", "params": { "path": "/count" } } } }',
  );
  lines.push(
    "Multiple bindings per path are supported via an array of action bindings.",
  );
  lines.push(
    "Watch bindings only fire on state changes, NOT on initial mount.",
  );
  lines.push("");

  // Built-in actions
  lines.push("BUILT-IN ACTIONS:");
  lines.push(
    '- setState: Set a state value. Params: { "path": "/statePath", "value": newValue }',
  );
  lines.push(
    '- pushState: Append to a state array. Params: { "path": "/arrayPath", "value": { ... } }',
  );
  lines.push(
    '- removeState: Remove from a state array by index. Params: { "path": "/arrayPath", "index": N }',
  );
  lines.push("");

  // Negative guidance rotation — include max 10 per prompt to avoid bloat
  const guidanceSet = selectNegativeGuidanceComponents(
    cn,
    catalog.components,
    10,
  );

  // Available components
  if (catalog.groups && catalog.groups.length > 0) {
    lines.push(`AVAILABLE COMPONENTS (${cn.length}):`);
    lines.push("");

    const grouped = new Set<string>();

    for (const group of catalog.groups) {
      lines.push(`## ${group.name}`);
      if (group.description) {
        lines.push(group.description);
      }
      lines.push("");

      for (const name of group.components) {
        const def = catalog.components[name];
        if (!def) continue;
        grouped.add(name);
        lines.push(...formatComponentLines(name, def, guidanceSet.has(name)));
      }
      lines.push("");
    }

    // Ungrouped components
    const ungrouped = cn.filter((n) => !grouped.has(n));
    if (ungrouped.length > 0) {
      lines.push("## Other");
      lines.push("");
      for (const name of ungrouped) {
        const def = catalog.components[name]!;
        lines.push(...formatComponentLines(name, def, guidanceSet.has(name)));
      }
      lines.push("");
    }
  } else {
    // Flat list (existing behavior)
    lines.push(`AVAILABLE COMPONENTS (${cn.length}):`);
    lines.push("");

    for (const [name, def] of Object.entries(catalog.components)) {
      lines.push(...formatComponentLines(name, def, guidanceSet.has(name)));
    }
    lines.push("");
  }

  // Custom actions
  const actionNames = catalog.actionNames();
  if (actionNames.length > 0) {
    lines.push("CUSTOM ACTIONS:");
    lines.push("");
    for (const [name, def] of Object.entries(catalog.actions)) {
      const paramsStr = def.params
        ? ` Params: ${formatZodSchema(def.params)}`
        : "";
      lines.push(`- ${name}: ${def.description}${paramsStr}`);
    }
    lines.push("");
  }

  // Composition patterns (matched against user prompt if provided)
  const matched = matchPatterns(options?.userPrompt ?? "");
  if (matched.length > 0) {
    lines.push(
      "COMPOSITION PATTERNS (reference examples for common UI layouts):",
    );
    lines.push("");
    for (const pattern of matched) {
      lines.push(`### ${pattern.name}`);
      lines.push(pattern.description);
      lines.push(`Components: ${pattern.components.join(", ")}`);
      lines.push("Example spec snippet:");
      lines.push("```json");
      lines.push(JSON.stringify(pattern.specSnippet, null, 2));
      lines.push("```");
      lines.push("");
    }
  }

  // Rules
  lines.push("RULES:");

  // Mode-specific rules (at the START of RULES section)
  const mode = options?.mode ?? "generate";
  if (mode === "chat") {
    lines.push(
      "- Respond naturally to the user. When generating or modifying UI, wrap your JSONL patches in a ```spec code fence.",
    );
    lines.push(
      "- You may include text before and after the fence to explain your changes.",
    );
  } else {
    lines.push(
      "- Output ONLY valid JSONL patches, one per line. No explanations, no markdown, no code fences.",
    );
  }

  lines.push("- ONLY use component types from the AVAILABLE COMPONENTS list");
  lines.push("- Always include a root element");
  lines.push(
    "- Use flat element keys (children reference keys, not nested objects)",
  );
  lines.push(
    '- State paths use RFC 6901 JSON Pointer syntax (e.g., "/todos/0/title")',
  );
  lines.push("- Stream patches progressively so the UI fills in as it streams");
  lines.push(
    "- Include realistic sample data in state for lists and dynamic content",
  );

  // Custom rules
  if (options?.customRules) {
    for (const rule of options.customRules) {
      lines.push(`- ${rule}`);
    }
  }

  // Build the default prompt first
  const defaultPrompt = lines.join("\n");

  // If a template is provided, let it override the default
  if (options?.template) {
    const context: PromptContext = {
      catalog,
      componentNames: catalog.componentNames(),
      actionNames: catalog.actionNames(),
      options: options ?? {},
      formatZodType: formatZodSchema,
      defaultPrompt,
    };
    return options.template(context);
  }

  return defaultPrompt;
}

// ---------------------------------------------------------------------------
// User Prompt
// ---------------------------------------------------------------------------

export interface UserPromptOptions {
  /** If provided, include the current spec and instruct the model to output patches only. */
  currentSpec?: Spec | null;
  /** If provided, include as context for data-driven generation. */
  stateContext?: Record<string, unknown>;
  /** If provided and > 0, truncate the user prompt text to this length. */
  maxPromptLength?: number;
}

/**
 * Wrap a user prompt with optional context about the current spec or state.
 * When a current spec is provided, the model is instructed to output only
 * RFC 6902 patches (refinement mode) instead of a full spec.
 */
export function buildUserPrompt(
  prompt: string,
  options?: UserPromptOptions,
): string {
  const parts: string[] = [];

  // Truncate prompt if maxPromptLength is set
  const userPrompt =
    options?.maxPromptLength && options.maxPromptLength > 0
      ? prompt.slice(0, options.maxPromptLength)
      : prompt;

  // Check if currentSpec is non-empty
  const specIsNonEmpty =
    options?.currentSpec &&
    options.currentSpec.root &&
    options.currentSpec.elements &&
    Object.keys(options.currentSpec.elements).length > 0;

  if (specIsNonEmpty) {
    parts.push("CURRENT SPEC (refinement mode):");
    parts.push(
      "The UI already has a spec. Output ONLY RFC 6902 JSON Patch operations to modify it. Do NOT regenerate the entire spec.",
    );
    parts.push("");
    parts.push("```json");
    parts.push(JSON.stringify(options!.currentSpec, null, 2));
    parts.push("```");
    parts.push("");
    parts.push(
      "IMPORTANT: The current UI is already loaded. Output ONLY the patches needed to make the requested change:",
    );
    parts.push(
      '- To add a new element: {"op":"add","path":"/elements/new-key","value":{...}}',
    );
    parts.push(
      '- To modify an existing element: {"op":"replace","path":"/elements/existing-key","value":{...}}',
    );
    parts.push(
      '- To remove an element: {"op":"remove","path":"/elements/old-key"}',
    );
    parts.push(
      '- To update the root: {"op":"replace","path":"/root","value":"new-root-key"}',
    );
    parts.push(
      '- To add state: {"op":"add","path":"/state/newKey","value":...}',
    );
    parts.push("DO NOT output patches for elements that don't need to change.");
    parts.push("");
  } else {
    parts.push(
      "Remember: Output /root first, then interleave /elements and /state patches so the UI fills in progressively.",
    );
    parts.push("");
  }

  if (options?.stateContext) {
    parts.push("STATE CONTEXT (current application data):");
    parts.push(
      "Use this data to populate the UI. Reference it via $state expressions.",
    );
    parts.push("");
    parts.push("```json");
    parts.push(JSON.stringify(options.stateContext, null, 2));
    parts.push("```");
    parts.push("");
  }

  parts.push(userPrompt);

  return parts.join("\n");
}
