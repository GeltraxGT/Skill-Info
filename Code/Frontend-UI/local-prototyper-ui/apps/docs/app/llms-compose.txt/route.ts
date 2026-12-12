import fs from "node:fs";
import path from "node:path";

// ---------------------------------------------------------------------------
// Types for the generated catalog JSON
// ---------------------------------------------------------------------------

interface CatalogPropSchema {
  type?: string;
  description?: string;
  enum?: string[];
  minimum?: number;
  maximum?: number;
  items?: CatalogPropSchema;
  properties?: Record<string, CatalogPropSchema>;
  required?: string[];
}

interface CatalogComponent {
  description: string;
  props: CatalogPropSchema;
  events: string[];
  slots: string[];
  example: Record<string, unknown> | null;
}

interface CatalogJSON {
  components: Record<string, CatalogComponent>;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function formatPropType(prop: CatalogPropSchema): string {
  if (prop.enum) {
    return prop.enum.map((v) => `"${v}"`).join(" | ");
  }
  if (prop.type === "array" && prop.items) {
    if (prop.items.properties) {
      return `${formatObjectType(prop.items)}[]`;
    }
    return `${prop.items.type ?? "unknown"}[]`;
  }
  if (prop.type === "object" && prop.properties) {
    return formatObjectType(prop);
  }
  if (prop.type === "integer") return "number";
  return prop.type ?? "unknown";
}

function formatObjectType(schema: CatalogPropSchema): string {
  if (!schema.properties) return "object";
  const required = new Set(schema.required ?? []);
  const parts = Object.entries(schema.properties).map(([key, prop]) => {
    const opt = required.has(key) ? "" : "?";
    return `${key}${opt}: ${formatPropType(prop)}`;
  });
  return `{ ${parts.join(", ")} }`;
}

function formatPropsBlock(component: CatalogComponent): string {
  const schema = component.props;
  if (!schema.properties) return "  (no props)";
  const required = new Set(schema.required ?? []);
  const lines: string[] = [];
  for (const [name, prop] of Object.entries(schema.properties)) {
    const opt = required.has(name) ? "" : "?";
    const typeStr = formatPropType(prop);
    const desc = prop.description ? ` -- ${prop.description}` : "";
    const constraints: string[] = [];
    if (prop.minimum !== undefined) constraints.push(`min: ${prop.minimum}`);
    if (prop.maximum !== undefined) constraints.push(`max: ${prop.maximum}`);
    const constraintStr =
      constraints.length > 0 ? ` (${constraints.join(", ")})` : "";
    lines.push(`  ${name}${opt}: ${typeStr}${constraintStr}${desc}`);
  }
  return lines.join("\n");
}

// ---------------------------------------------------------------------------
// Load catalog data
// ---------------------------------------------------------------------------

function loadCatalog(): CatalogJSON {
  const catalogPath = path.resolve(
    process.cwd(),
    "../../packages/compose/src/components/catalog.generated.json",
  );
  try {
    const raw = fs.readFileSync(catalogPath, "utf-8");
    return JSON.parse(raw) as CatalogJSON;
  } catch (err) {
    console.error(
      `[llms-compose] Failed to load catalog from ${catalogPath}: ${err instanceof Error ? err.message : String(err)}`,
    );
    return { components: {} };
  }
}

// ---------------------------------------------------------------------------
// Build the LLM reference text
// ---------------------------------------------------------------------------

function buildComposeReference(): string {
  const catalog = loadCatalog();
  const components = catalog.components;
  const componentNames = Object.keys(components);
  const lines: string[] = [];

  // ==========================================================================
  // Title
  // ==========================================================================

  lines.push("# @prototyperco/compose -- Complete Reference");
  lines.push("");
  lines.push(
    "> A declarative, JSON-based UI specification system for AI-generated interfaces.",
  );
  lines.push(
    "> An AI reading only this file should be able to generate valid compose specs.",
  );
  lines.push("");

  // ==========================================================================
  // Spec Format
  // ==========================================================================

  lines.push("## Spec Format");
  lines.push("");
  lines.push("A spec is a flat JSON object with three top-level fields:");
  lines.push("");
  lines.push("```typescript");
  lines.push("interface Spec {");
  lines.push(
    '  root: string                          // key of the root element (e.g. "main")',
  );
  lines.push(
    "  elements: Record<string, UIElement>   // flat map of element keys to elements",
  );
  lines.push(
    "  state?: Record<string, unknown>       // optional initial state model",
  );
  lines.push("}");
  lines.push("```");
  lines.push("");

  // UIElement
  lines.push("### UIElement");
  lines.push("");
  lines.push("```typescript");
  lines.push("interface UIElement {");
  lines.push(
    "  type: string                                          // component name from catalog",
  );
  lines.push(
    "  props: Record<string, unknown>                        // component props (may contain expressions)",
  );
  lines.push(
    "  children?: string[]                                   // child element keys (flat references)",
  );
  lines.push(
    "  visible?: VisibilityCondition                         // conditional rendering",
  );
  lines.push(
    "  on?: Record<string, ActionBinding>                    // event-to-action bindings",
  );
  lines.push(
    "  repeat?: { source: string, itemKey?: string }         // list rendering from state array",
  );
  lines.push(
    "  watch?: Record<string, ActionBinding | ActionBinding[]> // fire actions on state change",
  );
  lines.push("}");
  lines.push("```");
  lines.push("");
  lines.push(
    "IMPORTANT: Elements reference children by key, NOT by nesting. The elements map is always flat.",
  );
  lines.push("");

  // ==========================================================================
  // Components
  // ==========================================================================

  lines.push(`## Components (${componentNames.length})`);
  lines.push("");

  for (const [name, def] of Object.entries(components)) {
    lines.push(`### ${name}`);
    lines.push("");
    lines.push(def.description);
    lines.push("");
    lines.push("Props:");
    lines.push(formatPropsBlock(def));
    if (def.events.length > 0) {
      lines.push(`Events: ${def.events.join(", ")}`);
    }
    if (def.slots.length > 0) {
      lines.push(`Slots: ${def.slots.join(", ")}`);
    }
    if (def.example) {
      lines.push(`Example: ${JSON.stringify(def.example)}`);
    }
    lines.push("");
  }

  // ==========================================================================
  // Dynamic Expressions (8 types)
  // ==========================================================================

  lines.push("## Dynamic Expressions");
  lines.push("");
  lines.push("Props can use dynamic expressions instead of literal values:");
  lines.push("");
  lines.push("### $state -- Read from global state");
  lines.push('Syntax: `{ "$state": "/json/pointer/path" }`');
  lines.push(
    'Example: `{ "label": { "$state": "/user/name" } }` -- displays the value at /user/name',
  );
  lines.push("");
  lines.push("### $bindState -- Two-way binding to global state");
  lines.push('Syntax: `{ "$bindState": "/json/pointer/path" }`');
  lines.push(
    'Example: `{ "value": { "$bindState": "/form/email" } }` -- input value syncs with state',
  );
  lines.push("");
  lines.push("### $item -- Read from current repeat item");
  lines.push('Syntax: `{ "$item": "fieldName" }`');
  lines.push(
    'Example: `{ "label": { "$item": "title" } }` -- reads "title" from the current repeat item',
  );
  lines.push("");
  lines.push("### $bindItem -- Two-way binding to repeat item field");
  lines.push('Syntax: `{ "$bindItem": "fieldName" }`');
  lines.push(
    'Example: `{ "checked": { "$bindItem": "completed" } }` -- checkbox syncs with item.completed',
  );
  lines.push("");
  lines.push("### $index -- Current repeat index");
  lines.push('Syntax: `{ "$index": true }`');
  lines.push(
    'Example: `{ "label": { "$index": true } }` -- resolves to the zero-based index number of the current repeat item',
  );
  lines.push("");
  lines.push("### $cond -- Conditional value");
  lines.push(
    'Syntax: `{ "$cond": <VisibilityCondition>, "$then": valueIfTrue, "$else": valueIfFalse }`',
  );
  lines.push(
    'Example: `{ "$cond": { "$state": "/isAdmin" }, "$then": "Admin", "$else": "User" }`',
  );
  lines.push("");
  lines.push("### $template -- String interpolation");
  lines.push('Syntax: `{ "$template": "Hello ${/path/to/value}!" }`');
  lines.push(
    'Example: `{ "label": { "$template": "Welcome, ${/user/name}!" } }` -- state refs inside `${...}` are resolved',
  );
  lines.push("");
  lines.push("### $computed -- Call a registered computed function");
  lines.push('Syntax: `{ "$computed": "functionName", "args": { ... } }`');
  lines.push(
    'Example: `{ "$computed": "formatCurrency", "args": { "value": { "$state": "/total" } } }`',
  );
  lines.push("");

  // ==========================================================================
  // Built-in Actions (5)
  // ==========================================================================

  lines.push("## Built-in Actions");
  lines.push("");
  lines.push(
    "Actions are triggered via the `on` field on elements. Use these built-in actions for state management:",
  );
  lines.push("");
  lines.push("### setState");
  lines.push("Set a value at a state path.");
  lines.push('Params: `{ "path": "/statePath", "value": newValue }`');
  lines.push(
    'Example: `{ "on": { "press": { "action": "setState", "params": { "path": "/count", "value": 0 } } } }`',
  );
  lines.push("");
  lines.push("### pushState");
  lines.push("Append a value to a state array.");
  lines.push('Params: `{ "path": "/arrayPath", "value": { ... } }`');
  lines.push(
    'Example: `{ "on": { "press": { "action": "pushState", "params": { "path": "/todos", "value": { "id": "new", "text": "" } } } } }`',
  );
  lines.push("");
  lines.push("### removeState");
  lines.push("Remove an element from a state array by index.");
  lines.push('Params: `{ "path": "/arrayPath", "index": N }`');
  lines.push(
    'Example: `{ "on": { "press": { "action": "removeState", "params": { "path": "/todos", "index": 0 } } } }`',
  );
  lines.push("");
  lines.push("### toggleState");
  lines.push("Toggle a boolean at a state path.");
  lines.push('Params: `{ "path": "/statePath" }`');
  lines.push(
    'Example: `{ "on": { "press": { "action": "toggleState", "params": { "path": "/sidebar/open" } } } }`',
  );
  lines.push("");
  lines.push("### navigate");
  lines.push("Navigate to a URL.");
  lines.push('Params: `{ "url": "https://example.com" }`');
  lines.push("");

  // ==========================================================================
  // Action Binding (full shape)
  // ==========================================================================

  lines.push("## Action Binding Format");
  lines.push("");
  lines.push("```typescript");
  lines.push("interface ActionBinding {");
  lines.push("  action: string                     // action name");
  lines.push(
    "  params?: Record<string, unknown>   // parameters (may contain expressions)",
  );
  lines.push(
    "  confirm?: {                        // optional confirmation dialog",
  );
  lines.push("    title: string");
  lines.push("    message?: string");
  lines.push("    confirmLabel?: string");
  lines.push("    cancelLabel?: string");
  lines.push("  }");
  lines.push(
    "  onSuccess?: { navigate: string } | { set: Record<string, unknown> } | { action: string, params?: Record<string, unknown> }",
  );
  lines.push(
    "  onError?: { set: Record<string, unknown> } | { action: string, params?: Record<string, unknown> }",
  );
  lines.push("  preventDefault?: boolean");
  lines.push("}");
  lines.push("```");
  lines.push("");
  lines.push(
    "IMPORTANT: Action bindings go in the top-level `on` field, NOT inside `props`.",
  );
  lines.push("");

  // ==========================================================================
  // Visibility Conditions
  // ==========================================================================

  lines.push("## Visibility Conditions");
  lines.push("");
  lines.push("The `visible` field on elements controls conditional rendering.");
  lines.push("");
  lines.push("### Simple conditions");
  lines.push("");
  lines.push(
    '- Truthy check: `{ "$state": "/path" }` -- visible when state value is truthy',
  );
  lines.push(
    '- Falsy check: `{ "$state": "/path", "not": true }` -- visible when falsy',
  );
  lines.push('- Equality: `{ "$state": "/path", "eq": "value" }`');
  lines.push('- Inequality: `{ "$state": "/path", "neq": "value" }`');
  lines.push('- Greater than: `{ "$state": "/path", "gt": 5 }`');
  lines.push('- Greater or equal: `{ "$state": "/path", "gte": 5 }`');
  lines.push('- Less than: `{ "$state": "/path", "lt": 10 }`');
  lines.push('- Less or equal: `{ "$state": "/path", "lte": 10 }`');
  lines.push("");
  lines.push("### Comparison values");
  lines.push("");
  lines.push(
    'Numeric comparison operators (`gt`, `gte`, `lt`, `lte`) accept either a literal number or a `{ "$state": "/path" }` reference for dynamic comparison.',
  );
  lines.push("");
  lines.push("### Item and index conditions (inside repeat)");
  lines.push("");
  lines.push('- Item field: `{ "$item": "field", "eq": "value" }`');
  lines.push('- Index: `{ "$index": true, "gt": 0 }`');
  lines.push("");
  lines.push("### Logical combinators");
  lines.push("");
  lines.push(
    '- Implicit AND (array): `[{ "$state": "/a" }, { "$state": "/b" }]`',
  );
  lines.push('- Explicit AND: `{ "$and": [cond1, cond2] }`');
  lines.push('- Explicit OR: `{ "$or": [cond1, cond2] }`');
  lines.push("");

  // ==========================================================================
  // Validation
  // ==========================================================================

  lines.push("## Validation");
  lines.push("");
  lines.push("Field elements can include a `validation` config in props:");
  lines.push("");
  lines.push("```json");
  lines.push("{");
  lines.push('  "validation": {');
  lines.push('    "checks": [');
  lines.push(
    '      { "validator": "required", "message": "This field is required" },',
  );
  lines.push('      { "validator": "email", "message": "Invalid email" }');
  lines.push("    ],");
  lines.push('    "validateOn": "blur"');
  lines.push("  }");
  lines.push("}");
  lines.push("```");
  lines.push("");
  lines.push("### Built-in Validators (14)");
  lines.push("");
  lines.push("| Validator | Args | Description |");
  lines.push("| --- | --- | --- |");
  lines.push(
    "| `required` | -- | Value is not null/undefined/empty string/empty array |",
  );
  lines.push("| `email` | -- | Basic email format check |");
  lines.push(
    "| `minLength` | `{ min: number }` | String/array length >= min |",
  );
  lines.push(
    "| `maxLength` | `{ max: number }` | String/array length <= max |",
  );
  lines.push(
    "| `pattern` | `{ pattern: string }` | Value matches regex pattern |",
  );
  lines.push("| `min` | `{ min: number }` | Numeric value >= min |");
  lines.push("| `max` | `{ max: number }` | Numeric value <= max |");
  lines.push("| `numeric` | -- | Value is a valid number |");
  lines.push("| `url` | -- | Value is a valid URL |");
  lines.push(
    "| `matches` | `{ path: string }` | Value equals value at another state path |",
  );
  lines.push(
    "| `equalTo` | `{ value: any }` | Value strictly equals provided value |",
  );
  lines.push(
    "| `lessThan` | `{ path: string }` | Numeric value < value at state path |",
  );
  lines.push(
    "| `greaterThan` | `{ path: string }` | Numeric value > value at state path |",
  );
  lines.push(
    "| `requiredIf` | `{ path: string }` | Required only when field at path is truthy |",
  );
  lines.push("");
  lines.push(
    'Validator args can contain `{ "$state": "/path" }` for dynamic references.',
  );
  lines.push(
    "Checks can have an `enabled` field (a VisibilityCondition) to conditionally skip validation.",
  );
  lines.push(
    '`validateOn` can be `"change"` (default), `"blur"`, or `"submit"`.',
  );
  lines.push("");

  // ==========================================================================
  // Streaming Format (JSONL / RFC 6902)
  // ==========================================================================

  lines.push("## Streaming Format (JSONL / RFC 6902)");
  lines.push("");
  lines.push(
    "Specs are streamed as JSONL (one JSON object per line) using RFC 6902 JSON Patch operations.",
  );
  lines.push("");
  lines.push("### Patch operations");
  lines.push("");
  lines.push("```");
  lines.push('{ "op": "add", "path": "/root", "value": "main" }');
  lines.push(
    '{ "op": "add", "path": "/elements/main", "value": { "type": "Card", "props": { "title": "Hello" }, "children": ["text-1"] } }',
  );
  lines.push(
    '{ "op": "add", "path": "/elements/text-1", "value": { "type": "Text", "props": { "content": "World" } } }',
  );
  lines.push('{ "op": "add", "path": "/state/count", "value": 0 }');
  lines.push(
    '{ "op": "replace", "path": "/elements/text-1/props/content", "value": "Updated text" }',
  );
  lines.push('{ "op": "remove", "path": "/elements/old-element" }');
  lines.push("```");
  lines.push("");
  lines.push("### Progressive building pattern");
  lines.push("");
  lines.push("1. Output `/root` first");
  lines.push(
    "2. Interleave `/elements` and `/state` patches so the UI fills in progressively",
  );
  lines.push(
    "3. Stream state one array item at a time instead of one giant blob",
  );
  lines.push(
    "4. The UI renders as patches arrive -- elements appear as soon as they are streamed",
  );
  lines.push("");
  lines.push("### Refinement mode");
  lines.push("");
  lines.push(
    "When a spec already exists, output ONLY the patches needed to modify it:",
  );
  lines.push(
    '- Add new element: `{ "op": "add", "path": "/elements/new-key", "value": { ... } }`',
  );
  lines.push(
    '- Replace element: `{ "op": "replace", "path": "/elements/existing-key", "value": { ... } }`',
  );
  lines.push(
    '- Remove element: `{ "op": "remove", "path": "/elements/old-key" }`',
  );
  lines.push(
    '- Update state: `{ "op": "replace", "path": "/state/key", "value": newValue }`',
  );
  lines.push("");

  // ==========================================================================
  // Prompt Modes
  // ==========================================================================

  lines.push("## Prompt Modes");
  lines.push("");
  lines.push("### generate");
  lines.push("");
  lines.push(
    "Output ONLY valid JSONL patches, one per line. No explanations, no markdown, no code fences.",
  );
  lines.push("");
  lines.push("### chat");
  lines.push("");
  lines.push(
    "Respond conversationally. When generating or modifying UI, wrap JSONL patches in a \\`\\`\\`spec code fence.",
  );
  lines.push("Text before and after the fence explains the changes.");
  lines.push("");

  // ==========================================================================
  // DX Helpers
  // ==========================================================================

  lines.push("## DX Helpers (TypeScript)");
  lines.push("");
  lines.push(
    "When writing TypeScript integration code, these builder helpers are available:",
  );
  lines.push("");
  lines.push("### actionBinding.*");
  lines.push("");
  lines.push("```typescript");
  lines.push('import { actionBinding } from "@prototyperco/compose"');
  lines.push("");
  lines.push(
    "actionBinding.simple(action, params?)       // basic action binding",
  );
  lines.push("actionBinding.withConfirm(action, confirm, params?)");
  lines.push("actionBinding.withSuccess(action, onSuccess, params?)");
  lines.push("actionBinding.withError(action, onError, params?)");
  lines.push(
    "actionBinding.setState(path, value)         // shorthand for setState action",
  );
  lines.push(
    "actionBinding.pushState(path, value)        // shorthand for pushState action",
  );
  lines.push(
    "actionBinding.removeState(path, index)      // shorthand for removeState action",
  );
  lines.push(
    "actionBinding.toggleState(path)             // shorthand for toggleState action",
  );
  lines.push(
    "actionBinding.navigate(url)                 // shorthand for navigate action",
  );
  lines.push("```");
  lines.push("");
  lines.push("### check.*");
  lines.push("");
  lines.push("```typescript");
  lines.push('import { check } from "@prototyperco/compose"');
  lines.push("");
  lines.push("check.required(message?)");
  lines.push("check.email(message?)");
  lines.push("check.minLength(min, message?)");
  lines.push("check.maxLength(max, message?)");
  lines.push("check.pattern(pattern, message?)");
  lines.push("check.min(min, message?)");
  lines.push("check.max(max, message?)");
  lines.push("check.numeric(message?)");
  lines.push("check.url(message?)");
  lines.push("check.matches(statePath, message?)");
  lines.push("check.equalTo(value, message?)");
  lines.push("check.lessThan(statePath, message?)");
  lines.push("check.greaterThan(statePath, message?)");
  lines.push("check.requiredIf(fieldPath, message?)");
  lines.push("```");
  lines.push("");
  lines.push("### visibility.*");
  lines.push("");
  lines.push("```typescript");
  lines.push('import { visibility } from "@prototyperco/compose"');
  lines.push("");
  lines.push("visibility.always                           // true");
  lines.push("visibility.never                            // false");
  lines.push("visibility.when(path)                       // truthy check");
  lines.push("visibility.unless(path)                     // falsy check");
  lines.push("visibility.eq(path, value)                  // equality");
  lines.push("visibility.neq(path, value)                 // inequality");
  lines.push("visibility.gt(path, value)                  // greater than");
  lines.push("visibility.gte(path, value)                 // greater or equal");
  lines.push("visibility.lt(path, value)                  // less than");
  lines.push("visibility.lte(path, value)                 // less or equal");
  lines.push("visibility.and(...conditions)               // all must be true");
  lines.push(
    "visibility.or(...conditions)                // at least one true",
  );
  lines.push(
    "visibility.item.when(field)                 // repeat item truthy",
  );
  lines.push(
    "visibility.item.eq(field, value)            // repeat item equality",
  );
  lines.push(
    "visibility.index.eq(n)                      // repeat index check",
  );
  lines.push("```");
  lines.push("");

  // ==========================================================================
  // Common Patterns
  // ==========================================================================

  lines.push("## Common Patterns");
  lines.push("");

  // --- Form with validation ---
  lines.push("### Form with validation");
  lines.push("");
  lines.push("```jsonl");
  lines.push('{"op":"add","path":"/root","value":"form"}');
  lines.push(
    '{"op":"add","path":"/elements/form","value":{"type":"Card","props":{"title":"Sign Up"},"children":["email","password","submit"]}}',
  );
  lines.push(
    '{"op":"add","path":"/elements/email","value":{"type":"Input","props":{"label":"Email","placeholder":"you@example.com","type":"email","value":{"$bindState":"/form/email"},"validation":{"checks":[{"validator":"required","message":"Email is required"},{"validator":"email","message":"Invalid email"}],"validateOn":"blur"}}}}',
  );
  lines.push(
    '{"op":"add","path":"/elements/password","value":{"type":"Input","props":{"label":"Password","type":"password","value":{"$bindState":"/form/password"},"validation":{"checks":[{"validator":"required","message":"Password is required"},{"validator":"minLength","message":"At least 8 characters","args":{"min":8}}]}}}}',
  );
  lines.push(
    '{"op":"add","path":"/elements/submit","value":{"type":"Button","props":{"label":"Sign Up","variant":"default"},"on":{"press":{"action":"submitForm","params":{"email":{"$state":"/form/email"},"password":{"$state":"/form/password"}}}}}}',
  );
  lines.push(
    '{"op":"add","path":"/state/form","value":{"email":"","password":""}}',
  );
  lines.push("```");
  lines.push("");

  // --- Repeat with binding ---
  lines.push("### Repeat with data binding");
  lines.push("");
  lines.push("```jsonl");
  lines.push('{"op":"add","path":"/root","value":"container"}');
  lines.push(
    '{"op":"add","path":"/elements/container","value":{"type":"Card","props":{"title":"Todo List"},"children":["list","add-btn"]}}',
  );
  lines.push(
    '{"op":"add","path":"/elements/list","value":{"type":"Card","props":{"variant":"transparent"},"repeat":{"source":"/todos","itemKey":"id"},"children":["todo-item"]}}',
  );
  lines.push(
    '{"op":"add","path":"/elements/todo-item","value":{"type":"Checkbox","props":{"label":{"$item":"text"},"checked":{"$bindItem":"done"}}}}',
  );
  lines.push(
    '{"op":"add","path":"/elements/add-btn","value":{"type":"Button","props":{"label":"Add Todo"},"on":{"press":{"action":"pushState","params":{"path":"/todos","value":{"id":"3","text":"New task","done":false}}}}}}',
  );
  lines.push('{"op":"add","path":"/state/todos","value":[]}');
  lines.push(
    '{"op":"add","path":"/state/todos/0","value":{"id":"1","text":"Learn compose","done":false}}',
  );
  lines.push(
    '{"op":"add","path":"/state/todos/1","value":{"id":"2","text":"Build something","done":false}}',
  );
  lines.push("```");
  lines.push("");

  // --- Cascading selects ---
  lines.push("### Cascading selects");
  lines.push("");
  lines.push("```jsonl");
  lines.push('{"op":"add","path":"/root","value":"form"}');
  lines.push(
    '{"op":"add","path":"/elements/form","value":{"type":"Card","props":{"title":"Location"},"children":["country","city"]}}',
  );
  lines.push(
    '{"op":"add","path":"/elements/country","value":{"type":"Select","props":{"label":"Country","placeholder":"Select country","options":[{"label":"USA","value":"us"},{"label":"UK","value":"uk"}],"value":{"$bindState":"/country"}},"watch":{"/country":{"action":"loadCities","params":{"country":{"$state":"/country"}}}}}}',
  );
  lines.push(
    '{"op":"add","path":"/elements/city","value":{"type":"Select","props":{"label":"City","placeholder":"Select city","options":{"$state":"/cities"},"value":{"$bindState":"/city"}},"visible":{"$state":"/country"}}}',
  );
  lines.push('{"op":"add","path":"/state/country","value":""}');
  lines.push('{"op":"add","path":"/state/city","value":""}');
  lines.push('{"op":"add","path":"/state/cities","value":[]}');
  lines.push("```");
  lines.push("");

  // --- Action chaining ---
  lines.push("### Action chaining with confirmation");
  lines.push("");
  lines.push("```jsonl");
  lines.push('{"op":"add","path":"/root","value":"page"}');
  lines.push(
    '{"op":"add","path":"/elements/page","value":{"type":"Card","props":{"title":"Settings"},"children":["delete-btn","status"]}}',
  );
  lines.push(
    '{"op":"add","path":"/elements/delete-btn","value":{"type":"Button","props":{"label":"Delete Account","variant":"destructive"},"on":{"press":{"action":"deleteAccount","confirm":{"title":"Are you sure?","message":"This action cannot be undone.","confirmLabel":"Delete","cancelLabel":"Cancel"},"onSuccess":{"set":{"/status":"Account deleted"}},"onError":{"set":{"/status":"Failed to delete account"}}}}}}',
  );
  lines.push(
    '{"op":"add","path":"/elements/status","value":{"type":"Text","props":{"content":{"$state":"/status"},"variant":"muted"},"visible":{"$state":"/status"}}}',
  );
  lines.push('{"op":"add","path":"/state/status","value":""}');
  lines.push("```");
  lines.push("");

  // --- Multi-step wizard ---
  lines.push("### Multi-step wizard");
  lines.push("");
  lines.push("```jsonl");
  lines.push('{"op":"add","path":"/root","value":"wizard"}');
  lines.push(
    '{"op":"add","path":"/elements/wizard","value":{"type":"Card","props":{"title":"Setup Wizard"},"children":["step-tabs","step1","step2","step3","nav"]}}',
  );
  lines.push(
    '{"op":"add","path":"/elements/step-tabs","value":{"type":"Tabs","props":{"tabs":[{"label":"Account","value":"1"},{"label":"Profile","value":"2"},{"label":"Done","value":"3"}],"value":{"$bindState":"/step"}}}}',
  );
  lines.push(
    '{"op":"add","path":"/elements/step1","value":{"type":"Card","props":{"variant":"transparent"},"visible":{"$state":"/step","eq":"1"},"children":["email-input"]}}',
  );
  lines.push(
    '{"op":"add","path":"/elements/email-input","value":{"type":"Input","props":{"label":"Email","type":"email","value":{"$bindState":"/form/email"}}}}',
  );
  lines.push(
    '{"op":"add","path":"/elements/step2","value":{"type":"Card","props":{"variant":"transparent"},"visible":{"$state":"/step","eq":"2"},"children":["name-input"]}}',
  );
  lines.push(
    '{"op":"add","path":"/elements/name-input","value":{"type":"Input","props":{"label":"Full Name","value":{"$bindState":"/form/name"}}}}',
  );
  lines.push(
    '{"op":"add","path":"/elements/step3","value":{"type":"Card","props":{"variant":"transparent"},"visible":{"$state":"/step","eq":"3"},"children":["done-text"]}}',
  );
  lines.push(
    '{"op":"add","path":"/elements/done-text","value":{"type":"Text","props":{"content":{"$template":"All set, ${/form/name}! Check ${/form/email} for confirmation."},"variant":"lead"}}}',
  );
  lines.push(
    '{"op":"add","path":"/elements/nav","value":{"type":"Card","props":{"variant":"transparent","className":"flex gap-2"},"children":["prev-btn","next-btn"]}}',
  );
  lines.push(
    '{"op":"add","path":"/elements/prev-btn","value":{"type":"Button","props":{"label":"Back","variant":"outline","disabled":{"$cond":{"$state":"/step","eq":"1"},"$then":true,"$else":false}},"on":{"press":{"action":"prevStep"}},"visible":{"$state":"/step","neq":"1"}}}',
  );
  lines.push(
    '{"op":"add","path":"/elements/next-btn","value":{"type":"Button","props":{"label":{"$cond":{"$state":"/step","eq":"3"},"$then":"Finish","$else":"Next"}},"on":{"press":{"action":"nextStep"}}}}',
  );
  lines.push('{"op":"add","path":"/state/step","value":"1"}');
  lines.push(
    '{"op":"add","path":"/state/form","value":{"email":"","name":""}}',
  );
  lines.push("```");
  lines.push("");

  // ==========================================================================
  // Rules
  // ==========================================================================

  lines.push("## Rules");
  lines.push("");
  lines.push("- ONLY use component types from the Components list above");
  lines.push("- Always include a root element");
  lines.push(
    "- Use flat element keys -- children reference keys, not nested objects",
  );
  lines.push(
    '- State paths use RFC 6901 JSON Pointer syntax (e.g., "/todos/0/title")',
  );
  lines.push("- Stream patches progressively so the UI fills in as it streams");
  lines.push(
    "- Include realistic sample data in state for lists and dynamic content",
  );
  lines.push(
    "- ALWAYS use repeat for lists backed by state arrays -- NEVER hardcode individual elements per item",
  );
  lines.push(
    "- ALWAYS include state patches when the UI uses $state, $bindState, $item, $bindItem, $index, or repeat",
  );
  lines.push(
    "- Do NOT put action bindings inside props -- always use the top-level `on` field",
  );
  lines.push("");

  return lines.join("\n");
}

// ---------------------------------------------------------------------------
// Route handler
// ---------------------------------------------------------------------------

export function GET() {
  const text = buildComposeReference();

  return new Response(text, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
