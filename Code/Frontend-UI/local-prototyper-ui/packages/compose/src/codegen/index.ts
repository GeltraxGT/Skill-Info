// =============================================================================
// Codegen — specToJSX
// =============================================================================
//
// Converts a stream-ui Spec into copy-paste-ready JSX code that uses
// Prototyper UI components.
// =============================================================================

import type {
  Spec,
  UIElement,
  ActionBinding,
  VisibilityCondition,
} from "../core/types";
import type { Catalog } from "../catalog";
import { catalog as defaultCatalog } from "../components/catalog.generated";

// -----------------------------------------------------------------------------
// Public types
// -----------------------------------------------------------------------------

export interface CodegenOptions {
  /** Indentation size (default: 2) */
  indent?: number;
  /** Component name for the exported function (default: "GeneratedUI") */
  componentName?: string;
  /** Import path prefix (default: "@/registry/ui") */
  importPrefix?: string;
  /** Catalog to derive import map from (uses default if omitted) */
  catalog?: Catalog;
}

// -----------------------------------------------------------------------------
// Component → import path mapping (auto-discovered from catalog)
// -----------------------------------------------------------------------------

/** Convert PascalCase to kebab-case: "NumberField" → "number-field" */
function toKebabCase(name: string): string {
  return name
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();
}

/** Components that map to plain HTML elements (no import needed). */
const HTML_COMPONENTS: Record<string, true> = {
  Heading: true,
  Text: true,
};

/**
 * Build the component → import file map dynamically from a catalog.
 * Each catalog component maps PascalCase → kebab-case.
 * Compound sub-components (from compoundStructure) map to the parent's file,
 * but only if they aren't already a top-level catalog component.
 */
export function buildImportMap(catalog: Catalog): Record<string, string> {
  const map: Record<string, string> = {};
  const catalogNames = new Set(Object.keys(catalog.components));

  // First pass: map all top-level catalog components
  for (const name of catalogNames) {
    if (HTML_COMPONENTS[name]) continue;
    map[name] = toKebabCase(name);
  }

  // Second pass: register compound sub-components under parent file,
  // but only if they aren't already a top-level component
  for (const [name, def] of Object.entries(catalog.components)) {
    if (HTML_COMPONENTS[name] || !def.compoundStructure) continue;
    const file = toKebabCase(name);
    const children = [
      ...(def.compoundStructure.requiredChildren ?? []),
      ...(def.compoundStructure.optionalChildren ?? []),
    ];
    for (const child of children) {
      if (!catalogNames.has(child)) {
        map[child] = file;
      }
    }
  }

  return map;
}

/** Lazily cached import map built from the default catalog. */
let _defaultImportMap: Record<string, string> | null = null;

function getImportMap(catalog?: Catalog): Record<string, string> {
  if (catalog) return buildImportMap(catalog);
  if (!_defaultImportMap) {
    _defaultImportMap = buildImportMap(defaultCatalog);
  }
  return _defaultImportMap;
}

// -----------------------------------------------------------------------------
// Helpers — state path to variable name
// -----------------------------------------------------------------------------

/**
 * Convert a JSON Pointer path like "/user/name" to a camelCase variable name
 * like "userName".
 */
function pathToVarName(path: string): string {
  const segments = path.replace(/^\//, "").split("/").filter(Boolean);
  if (segments.length === 0) return "value";
  return segments
    .map((s, i) => (i === 0 ? s : s.charAt(0).toUpperCase() + s.slice(1)))
    .join("");
}

/**
 * Convert a variable name to its setter: "clicked" → "setClicked".
 */
function toSetter(name: string): string {
  return `set${name.charAt(0).toUpperCase()}${name.slice(1)}`;
}

// -----------------------------------------------------------------------------
// Helpers — type guards for conditions
// -----------------------------------------------------------------------------

function isStateCondition(
  c: unknown,
): c is { $state: string } & Record<string, unknown> {
  return typeof c === "object" && c !== null && "$state" in c;
}

function isAndCondition(c: unknown): c is { $and: VisibilityCondition[] } {
  return typeof c === "object" && c !== null && "$and" in c;
}

function isOrCondition(c: unknown): c is { $or: VisibilityCondition[] } {
  return typeof c === "object" && c !== null && "$or" in c;
}

// -----------------------------------------------------------------------------
// Codegen context (accumulates imports and state)
// -----------------------------------------------------------------------------

interface CodegenContext {
  spec: Spec;
  indent: number;
  importPrefix: string;
  /** Resolved import map for this codegen run */
  importMap: Record<string, string>;
  /** Collected imports: file → Set of named exports */
  imports: Map<string, Set<string>>;
  /** State keys and their initial values */
  stateEntries: Map<string, unknown>;
  /** Whether we need `import { useState } from "react"` */
  needsUseState: boolean;
}

function createContext(
  spec: Spec,
  options: CodegenOptions = {},
): CodegenContext {
  const ctx: CodegenContext = {
    spec,
    indent: options.indent ?? 2,
    importPrefix: options.importPrefix ?? "@/registry/ui",
    importMap: getImportMap(options.catalog),
    imports: new Map(),
    stateEntries: new Map(),
    needsUseState: false,
  };

  // Pre-populate state entries from spec.state
  if (spec.state) {
    for (const [key, value] of Object.entries(spec.state)) {
      ctx.stateEntries.set(key, value);
      ctx.needsUseState = true;
    }
  }

  return ctx;
}

function addImport(ctx: CodegenContext, component: string): void {
  const file = ctx.importMap[component];
  if (!file) return; // HTML element or unknown — no import
  const path = `${ctx.importPrefix}/${file}`;
  if (!ctx.imports.has(path)) {
    ctx.imports.set(path, new Set());
  }
  ctx.imports.get(path)!.add(component);
}

// -----------------------------------------------------------------------------
// Indentation helper
// -----------------------------------------------------------------------------

function pad(ctx: CodegenContext, depth: number): string {
  return " ".repeat(ctx.indent * depth);
}

// -----------------------------------------------------------------------------
// Expression rendering
// -----------------------------------------------------------------------------

function renderDynamicValue(value: unknown): string {
  if (typeof value === "object" && value !== null) {
    if ("$state" in value) {
      const v = value as { $state: string };
      return `{${pathToVarName(v.$state)}}`;
    }
    if ("$bindState" in value) {
      const v = value as { $bindState: string };
      return `{${pathToVarName(v.$bindState)}}`;
    }
    if ("$item" in value) {
      const v = value as { $item: string };
      const field = v.$item;
      return field ? `{item.${field}}` : `{item}`;
    }
    if ("$index" in value) {
      return `{index}`;
    }
    if ("$template" in value) {
      const v = value as { $template: string };
      // Convert ${/path} references to template literal with variable names.
      // First escape backticks and lone ${ sequences that aren't path refs,
      // then substitute ${/path} with ${varName}.
      const escaped = v.$template
        .replace(/`/g, "\\`")
        .replace(/\$\{(?!\/)/g, "\\${");
      const converted = escaped.replace(
        /\$\{(\/[^}]+)\}/g,
        (_, p: string) => `\${${pathToVarName(p)}}`,
      );
      return "{`" + converted + "`}";
    }
    if ("$computed" in value) {
      const v = value as { $computed: string; args?: Record<string, unknown> };
      return `{${v.$computed}}`;
    }
    if ("$cond" in value) {
      const v = value as { $cond: unknown; $then: unknown; $else?: unknown };
      const condStr = renderCondition(v.$cond as VisibilityCondition);
      const thenStr = renderDynamicValue(v.$then);
      const elseStr =
        v.$else !== undefined ? renderDynamicValue(v.$else) : '""';
      // Strip outer {} from sub-expressions if present
      const unwrap = (s: string) =>
        s.startsWith("{") && s.endsWith("}") ? s.slice(1, -1) : s;
      return `{${condStr} ? ${unwrap(thenStr)} : ${unwrap(elseStr)}}`;
    }
  }
  return `"${String(value).replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}

/**
 * Check if a value is a dynamic expression.
 */
function isDynamic(value: unknown): boolean {
  if (typeof value !== "object" || value === null) return false;
  return (
    "$state" in value ||
    "$bindState" in value ||
    "$item" in value ||
    "$index" in value ||
    "$template" in value ||
    "$computed" in value ||
    "$cond" in value
  );
}

// -----------------------------------------------------------------------------
// Visibility rendering
// -----------------------------------------------------------------------------

function renderCondition(cond: VisibilityCondition): string {
  if (typeof cond === "boolean") {
    return cond ? "true" : "false";
  }

  if (Array.isArray(cond)) {
    // Implicit AND
    const parts = (cond as VisibilityCondition[]).map(renderCondition);
    return parts.join(" && ");
  }

  if (isAndCondition(cond)) {
    const parts = cond.$and.map(renderCondition);
    return parts.join(" && ");
  }

  if (isOrCondition(cond)) {
    const parts = cond.$or.map(renderCondition);
    return `(${parts.join(" || ")})`;
  }

  if (isStateCondition(cond)) {
    const varName = pathToVarName(cond.$state);
    if ("eq" in cond) return `${varName} === ${JSON.stringify(cond.eq)}`;
    if ("neq" in cond) return `${varName} !== ${JSON.stringify(cond.neq)}`;
    if ("gt" in cond) return `${varName} > ${cond.gt}`;
    if ("gte" in cond) return `${varName} >= ${cond.gte}`;
    if ("lt" in cond) return `${varName} < ${cond.lt}`;
    if ("lte" in cond) return `${varName} <= ${cond.lte}`;
    if (cond.not) return `!${varName}`;
    return varName;
  }

  // Item / index conditions — use generic variable names
  if (typeof cond === "object" && cond !== null && "$item" in cond) {
    const c = cond as {
      $item: string;
      eq?: unknown;
      neq?: unknown;
      not?: boolean;
    };
    const field = c.$item ? `item.${c.$item}` : "item";
    if ("eq" in c) return `${field} === ${JSON.stringify(c.eq)}`;
    if ("neq" in c) return `${field} !== ${JSON.stringify(c.neq)}`;
    if (c.not) return `!${field}`;
    return field;
  }

  if (typeof cond === "object" && cond !== null && "$index" in cond) {
    const c = cond as { $index: true; eq?: unknown; gt?: number; lt?: number };
    if ("eq" in c) return `index === ${JSON.stringify(c.eq)}`;
    if ("gt" in c) return `index > ${c.gt}`;
    if ("lt" in c) return `index < ${c.lt}`;
    return "index";
  }

  return "true";
}

// -----------------------------------------------------------------------------
// Action rendering
// -----------------------------------------------------------------------------

function renderAction(
  ctx: CodegenContext,
  eventName: string,
  binding: ActionBinding,
): { handlerName: string; handlerBody: string } {
  const reactEvent =
    eventName === "press"
      ? "onClick"
      : `on${eventName.charAt(0).toUpperCase()}${eventName.slice(1)}`;
  const handlerName = reactEvent;

  let body: string;

  if (binding.action === "setState" && binding.params) {
    const path = binding.params.path as string;
    const value = binding.params.value;
    const varName = pathToVarName(path);
    const setter = toSetter(varName);

    if (
      typeof value === "boolean" ||
      typeof value === "number" ||
      typeof value === "string"
    ) {
      body = `${setter}(${JSON.stringify(value)})`;
    } else if (
      typeof value === "object" &&
      value !== null &&
      "$state" in value
    ) {
      const srcVar = pathToVarName((value as { $state: string }).$state);
      body = `${setter}(${srcVar})`;
    } else {
      body = `${setter}(${JSON.stringify(value)})`;
    }
  } else if (binding.action === "toggleState" && binding.params) {
    const path = binding.params.path as string;
    const varName = pathToVarName(path);
    const setter = toSetter(varName);
    body = `${setter}((prev) => !prev)`;
  } else if (binding.action === "appendItem" && binding.params) {
    const path = binding.params.path as string;
    const varName = pathToVarName(path);
    const setter = toSetter(varName);
    const item = binding.params.item;
    body = `${setter}((prev) => [...prev, ${JSON.stringify(item)}])`;
  } else if (binding.action === "removeItem" && binding.params) {
    const path = binding.params.path as string;
    const varName = pathToVarName(path);
    const setter = toSetter(varName);
    body = `${setter}((prev) => prev.filter((_, i) => i !== index))`;
  } else {
    body = `/* ${binding.action}${binding.params ? ": " + JSON.stringify(binding.params) : ""} */`;
  }

  return { handlerName, handlerBody: body };
}

// -----------------------------------------------------------------------------
// Compound component patterns
// -----------------------------------------------------------------------------

interface CompoundPattern {
  /** Generate the inner JSX for a compound component. Returns lines of JSX, or null to skip. */
  render: (
    ctx: CodegenContext,
    props: Record<string, unknown>,
    depth: number,
  ) => string[] | null;
  /** Props consumed by the pattern (excluded from attributes). */
  consumedProps: string[];
}

/**
 * Map of component types to their compound rendering patterns.
 * When a component matches, the pattern generates nested JSX
 * with proper sub-component structure.
 */
export const COMPOUND_PATTERNS: Record<string, CompoundPattern> = {
  Select: {
    consumedProps: ["options", "placeholder"],
    render(ctx, props, depth) {
      const options = props.options as
        | Array<{ value: string; label: string }>
        | undefined;
      if (!options || !Array.isArray(options)) return null;
      const p = (d: number) => pad(ctx, d);
      const placeholder = props.placeholder as string | undefined;

      addImport(ctx, "SelectTrigger");
      addImport(ctx, "SelectValue");
      addImport(ctx, "SelectContent");
      addImport(ctx, "SelectItem");

      const lines: string[] = [];
      lines.push(`${p(depth)}<SelectTrigger>`);
      lines.push(
        `${p(depth + 1)}<SelectValue${placeholder ? ` placeholder="${placeholder}"` : ""} />`,
      );
      lines.push(`${p(depth)}</SelectTrigger>`);
      lines.push(`${p(depth)}<SelectContent>`);
      for (const opt of options) {
        lines.push(
          `${p(depth + 1)}<SelectItem value="${opt.value}">${opt.label}</SelectItem>`,
        );
      }
      lines.push(`${p(depth)}</SelectContent>`);
      return lines;
    },
  },

  Card: {
    consumedProps: ["title", "description", "header", "footer"],
    render(ctx, props, depth) {
      const title = props.title as string | undefined;
      const description = props.description as string | undefined;
      const footer = props.footer as string | undefined;
      if (!title && !description && !footer) return null;
      const p = (d: number) => pad(ctx, d);

      const lines: string[] = [];
      if (title || description) {
        addImport(ctx, "CardHeader");
        lines.push(`${p(depth)}<CardHeader>`);
        if (title) {
          addImport(ctx, "CardTitle");
          lines.push(`${p(depth + 1)}<CardTitle>${title}</CardTitle>`);
        }
        if (description) {
          addImport(ctx, "CardDescription");
          lines.push(
            `${p(depth + 1)}<CardDescription>${description}</CardDescription>`,
          );
        }
        lines.push(`${p(depth)}</CardHeader>`);
      }
      return lines;
    },
  },

  Dialog: {
    consumedProps: ["title", "description"],
    render(ctx, props, depth) {
      const title = props.title as string | undefined;
      const description = props.description as string | undefined;
      if (!title && !description) return null;
      const p = (d: number) => pad(ctx, d);

      addImport(ctx, "DialogContent");
      const lines: string[] = [];
      lines.push(`${p(depth)}<DialogContent>`);
      if (title || description) {
        addImport(ctx, "DialogHeader");
        lines.push(`${p(depth + 1)}<DialogHeader>`);
        if (title) {
          addImport(ctx, "DialogTitle");
          lines.push(`${p(depth + 2)}<DialogTitle>${title}</DialogTitle>`);
        }
        if (description) {
          addImport(ctx, "DialogDescription");
          lines.push(
            `${p(depth + 2)}<DialogDescription>${description}</DialogDescription>`,
          );
        }
        lines.push(`${p(depth + 1)}</DialogHeader>`);
      }
      lines.push(`${p(depth)}</DialogContent>`);
      return lines;
    },
  },

  Accordion: {
    consumedProps: ["items"],
    render(ctx, props, depth) {
      const items = props.items as
        | Array<{ title: string; value: string; content?: string }>
        | undefined;
      if (!items || !Array.isArray(items)) return null;
      const p = (d: number) => pad(ctx, d);

      addImport(ctx, "AccordionItem");
      addImport(ctx, "AccordionTrigger");
      addImport(ctx, "AccordionContent");

      const lines: string[] = [];
      for (const item of items) {
        lines.push(`${p(depth)}<AccordionItem value="${item.value}">`);
        lines.push(
          `${p(depth + 1)}<AccordionTrigger>${item.title}</AccordionTrigger>`,
        );
        if (item.content) {
          lines.push(
            `${p(depth + 1)}<AccordionContent>${item.content}</AccordionContent>`,
          );
        } else {
          lines.push(`${p(depth + 1)}<AccordionContent />`);
        }
        lines.push(`${p(depth)}</AccordionItem>`);
      }
      return lines;
    },
  },

  Tabs: {
    consumedProps: ["items", "tabs"],
    render(ctx, props, depth) {
      const items = (props.items ?? props.tabs) as
        | Array<{ value: string; label: string; content?: string }>
        | undefined;
      if (!items || !Array.isArray(items)) return null;
      const p = (d: number) => pad(ctx, d);

      addImport(ctx, "TabsList");
      addImport(ctx, "TabsTrigger");
      addImport(ctx, "TabsContent");

      const lines: string[] = [];
      lines.push(`${p(depth)}<TabsList>`);
      for (const tab of items) {
        lines.push(
          `${p(depth + 1)}<TabsTrigger value="${tab.value}">${tab.label}</TabsTrigger>`,
        );
      }
      lines.push(`${p(depth)}</TabsList>`);
      for (const tab of items) {
        if (tab.content) {
          lines.push(
            `${p(depth)}<TabsContent value="${tab.value}">${tab.content}</TabsContent>`,
          );
        } else {
          lines.push(`${p(depth)}<TabsContent value="${tab.value}" />`);
        }
      }
      return lines;
    },
  },
};

// -----------------------------------------------------------------------------
// Element rendering
// -----------------------------------------------------------------------------

/** Props that should not be rendered as JSX attributes (handled separately). */
const EXCLUDED_PROPS = new Set(["text", "content", "label", "items"]);

/**
 * Render a prop value as a JSX attribute string.
 */
function renderPropValue(value: unknown): string {
  if (typeof value === "string")
    return `"${value.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
  if (typeof value === "boolean") return value ? "" : `{false}`;
  if (typeof value === "number") return `{${value}}`;
  if (isDynamic(value)) return renderDynamicValue(value);
  if (typeof value === "object" && value !== null)
    return `{${JSON.stringify(value)}}`;
  return `{${JSON.stringify(value)}}`;
}

function renderElement(
  ctx: CodegenContext,
  key: string,
  depth: number,
): string[] {
  const element = ctx.spec.elements[key];
  if (!element) return [`${pad(ctx, depth)}{/* missing element: ${key} */}`];

  const lines: string[] = [];
  const p = (d: number) => pad(ctx, d);

  // Handle repeat binding
  if (element.repeat) {
    const sourceVar = pathToVarName(element.repeat.source);
    const itemKey = element.repeat.itemKey;
    lines.push(
      `${p(depth)}{${sourceVar}.map((item${itemKey ? "" : ", index"}) => (`,
    );
    const innerLines = renderSingleElement(
      ctx,
      key,
      element,
      depth + 1,
      itemKey,
    );
    lines.push(...innerLines);
    lines.push(`${p(depth)}))}`);
    return lines;
  }

  // Handle visibility
  if (element.visible !== undefined && element.visible !== true) {
    if (element.visible === false) {
      lines.push(`${p(depth)}{/* hidden: ${key} */}`);
      return lines;
    }
    const condStr = renderCondition(element.visible);
    lines.push(`${p(depth)}{${condStr} && (`);
    const innerLines = renderSingleElement(ctx, key, element, depth + 1);
    lines.push(...innerLines);
    lines.push(`${p(depth)})}`);
    return lines;
  }

  return renderSingleElement(ctx, key, element, depth);
}

function renderSingleElement(
  ctx: CodegenContext,
  key: string,
  element: UIElement,
  depth: number,
  repeatItemKey?: string,
): string[] {
  const lines: string[] = [];
  const p = (d: number) => pad(ctx, d);
  const { type, props, children, on } = element;

  // Determine the JSX tag
  let tag: string;
  let isHtml = false;

  if (type === "Heading") {
    const level = (props.level as number) ?? 2;
    tag = `h${Math.min(Math.max(level, 1), 6)}`;
    isHtml = true;
  } else if (type === "Text") {
    tag = "p";
    isHtml = true;
  } else {
    tag = type;
    addImport(ctx, type);
  }

  // Collect attributes
  const attrs: string[] = [];

  // Add key prop for repeated elements
  if (repeatItemKey) {
    attrs.push(`key={item.${repeatItemKey}}`);
  }

  // Check for compound component pattern
  const compoundPattern = COMPOUND_PATTERNS[type];
  const compoundConsumed = compoundPattern
    ? new Set(compoundPattern.consumedProps)
    : null;

  // Render props as attributes
  for (const [propName, propValue] of Object.entries(props)) {
    // Skip props that become children
    if (type === "Heading" && propName === "text") continue;
    if (type === "Heading" && propName === "level") continue;
    if (type === "Text" && propName === "content") continue;
    if (type === "Button" && propName === "label") continue;
    if (type === "Badge" && propName === "label") continue;

    // Skip props consumed by compound patterns
    if (compoundConsumed?.has(propName)) continue;

    // Handle $bindState specially — generates value + onChange
    if (
      isDynamic(propValue) &&
      typeof propValue === "object" &&
      propValue !== null &&
      "$bindState" in propValue
    ) {
      const bindPath = (propValue as { $bindState: string }).$bindState;
      const varName = pathToVarName(bindPath);
      const setter = toSetter(varName);

      // Determine the appropriate value/onChange pattern
      if (type === "Checkbox" || type === "Switch") {
        attrs.push(`checked={${varName}}`);
        attrs.push(`onCheckedChange={${setter}}`);
      } else if (type === "Select") {
        attrs.push(`value={${varName}}`);
        attrs.push(`onValueChange={${setter}}`);
      } else if (type === "Slider") {
        attrs.push(`value={[${varName}]}`);
        attrs.push(`onValueChange={([v]) => ${setter}(v)}`);
      } else if (type === "RadioGroup") {
        attrs.push(`value={${varName}}`);
        attrs.push(`onValueChange={${setter}}`);
      } else {
        // Input, Textarea, etc.
        attrs.push(`value={${varName}}`);
        attrs.push(`onChange={(e) => ${setter}(e.target.value)}`);
      }
      continue;
    }

    // Handle dynamic values
    if (isDynamic(propValue)) {
      attrs.push(`${propName}=${renderDynamicValue(propValue)}`);
      continue;
    }

    // Static values
    const rendered = renderPropValue(propValue);
    if (rendered === "") {
      // Boolean true — just the prop name
      attrs.push(propName);
    } else {
      attrs.push(`${propName}=${rendered}`);
    }
  }

  // Render event handlers
  if (on) {
    for (const [eventName, rawBinding] of Object.entries(on)) {
      const bindings = Array.isArray(rawBinding) ? rawBinding : [rawBinding];

      if (bindings.length === 0) continue;

      if (bindings.length === 1) {
        // Single binding — existing behavior
        const { handlerName, handlerBody } = renderAction(
          ctx,
          eventName,
          bindings[0]!,
        );
        if (handlerBody.startsWith("/*")) {
          attrs.push(`${handlerName}={() => { ${handlerBody} }}`);
        } else {
          attrs.push(
            `${handlerName}={() => {\n${p(depth + 2)}${handlerBody}\n${p(depth + 1)}}}`,
          );
        }
      } else {
        // Multiple bindings — multi-statement handler
        const reactEvent =
          eventName === "press"
            ? "onClick"
            : `on${eventName.charAt(0).toUpperCase()}${eventName.slice(1)}`;
        const bodies = bindings.map(
          (b) => renderAction(ctx, eventName, b).handlerBody,
        );
        const bodyStr = bodies.map((b) => `${p(depth + 2)}${b}`).join("\n");
        attrs.push(`${reactEvent}={() => {\n${bodyStr}\n${p(depth + 1)}}}`);
      }
    }
  }

  // Determine inner content
  const innerContent: string[] = [];

  // Compound component pattern rendering
  if (compoundPattern) {
    const compoundLines = compoundPattern.render(ctx, props, depth + 1);
    if (compoundLines) {
      innerContent.push(...compoundLines);
    }
  }

  // Text content from props
  if (type === "Heading" && props.text != null) {
    const text = props.text;
    if (isDynamic(text)) {
      innerContent.push(`${p(depth + 1)}${renderDynamicValue(text)}`);
    } else {
      innerContent.push(`${p(depth + 1)}${String(text)}`);
    }
  } else if (type === "Text" && props.content != null) {
    const content = props.content;
    if (isDynamic(content)) {
      innerContent.push(`${p(depth + 1)}${renderDynamicValue(content)}`);
    } else {
      innerContent.push(`${p(depth + 1)}${String(content)}`);
    }
  } else if ((type === "Button" || type === "Badge") && props.label != null) {
    const label = props.label;
    if (isDynamic(label)) {
      innerContent.push(`${p(depth + 1)}${renderDynamicValue(label)}`);
    } else {
      innerContent.push(`${p(depth + 1)}${String(label)}`);
    }
  }

  // Render child elements
  if (children && children.length > 0) {
    for (const childKey of children) {
      innerContent.push(...renderElement(ctx, childKey, depth + 1));
    }
  }

  // Assemble the JSX
  const hasContent = innerContent.length > 0;
  const hasAttrs = attrs.length > 0;

  if (!hasContent && !hasAttrs) {
    // Self-closing, no attrs
    lines.push(`${p(depth)}<${tag} />`);
  } else if (!hasContent && hasAttrs) {
    // Self-closing with attrs
    if (attrs.length === 1) {
      lines.push(`${p(depth)}<${tag} ${attrs[0]} />`);
    } else {
      lines.push(`${p(depth)}<${tag}`);
      for (const attr of attrs) {
        lines.push(`${p(depth + 1)}${attr}`);
      }
      lines.push(`${p(depth)}/>`);
    }
  } else if (hasContent && !hasAttrs) {
    // Open/close with children
    lines.push(`${p(depth)}<${tag}>`);
    lines.push(...innerContent);
    lines.push(`${p(depth)}</${tag}>`);
  } else {
    // Open/close with attrs and children
    if (attrs.length === 1) {
      lines.push(`${p(depth)}<${tag} ${attrs[0]}>`);
    } else {
      lines.push(`${p(depth)}<${tag}`);
      for (const attr of attrs) {
        lines.push(`${p(depth + 1)}${attr}`);
      }
      lines.push(`${p(depth)}>`);
    }
    lines.push(...innerContent);
    lines.push(`${p(depth)}</${tag}>`);
  }

  return lines;
}

// -----------------------------------------------------------------------------
// Import rendering
// -----------------------------------------------------------------------------

function renderImports(ctx: CodegenContext): string[] {
  const lines: string[] = [];

  // React imports
  if (ctx.needsUseState) {
    lines.push(`import { useState } from "react"`);
  }

  // Component imports — sort by path
  const sortedPaths = [...ctx.imports.keys()].sort();
  for (const path of sortedPaths) {
    const names = [...ctx.imports.get(path)!].sort();
    lines.push(`import { ${names.join(", ")} } from "${path}"`);
  }

  return lines;
}

// -----------------------------------------------------------------------------
// State rendering
// -----------------------------------------------------------------------------

function renderState(ctx: CodegenContext): string[] {
  if (ctx.stateEntries.size === 0) return [];

  const lines: string[] = [];
  const p = (d: number) => pad(ctx, d);

  for (const [key, initialValue] of ctx.stateEntries) {
    const varName = pathToVarName(`/${key}`);
    const setter = toSetter(varName);
    const valueStr = renderInitialValue(initialValue);
    lines.push(`${p(1)}const [${varName}, ${setter}] = useState(${valueStr})`);
  }

  return lines;
}

function renderInitialValue(value: unknown): string {
  if (value === null) return "null";
  if (value === undefined) return "undefined";
  if (typeof value === "string")
    return `"${value.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
  if (typeof value === "number" || typeof value === "boolean")
    return String(value);
  return JSON.stringify(value);
}

// -----------------------------------------------------------------------------
// Main entry point
// -----------------------------------------------------------------------------

/**
 * Convert a stream-ui Spec into copy-paste-ready JSX code
 * that uses Prototyper UI components.
 */
export function specToJSX(spec: Spec, options?: CodegenOptions): string {
  const componentName = options?.componentName ?? "GeneratedUI";
  const ctx = createContext(spec, options);
  const p = (d: number) => pad(ctx, d);

  // Phase 1: Render the JSX tree (this populates ctx.imports as a side-effect)
  const jsxLines = renderElement(ctx, spec.root, 2);

  // Phase 2: Build the full file
  const output: string[] = [];

  // "use client" directive
  output.push(`"use client"`);
  output.push("");

  // Imports
  const importLines = renderImports(ctx);
  if (importLines.length > 0) {
    output.push(...importLines);
    output.push("");
  }

  // Component function
  output.push(`export function ${componentName}() {`);

  // State hooks
  const stateLines = renderState(ctx);
  if (stateLines.length > 0) {
    output.push(...stateLines);
    output.push("");
  }

  // Return statement
  output.push(`${p(1)}return (`);
  output.push(...jsxLines);
  output.push(`${p(1)})`);
  output.push(`}`);
  output.push("");

  return output.join("\n");
}
