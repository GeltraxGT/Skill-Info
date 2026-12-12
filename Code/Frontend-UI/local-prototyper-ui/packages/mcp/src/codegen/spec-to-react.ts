// =============================================================================
// Spec → React Code Generator
// =============================================================================
// Converts a Compose flat spec into a real React/TSX component string,
// reverse-mapping Compose wrapper semantics to actual component patterns.

import type { Spec } from "../session/types.js";
import { toKebabCase } from "../tools/design-helpers.js";

// ---------------------------------------------------------------------------
// Public types
// ---------------------------------------------------------------------------

export interface CodegenOptions {
  /** PascalCase component name (default: "GeneratedUI") */
  componentName?: string;
  /** Import style — registry uses "@/registry/ui/x", package uses "@prototyperco/ui" */
  importStyle?: "registry" | "package";
  /** Custom import prefix for registry style (default: "@/registry/ui") */
  importPrefix?: string;
  /** Emit TypeScript (default: true) */
  typescript?: boolean;
}

// ---------------------------------------------------------------------------
// Import mapping — Compose type → { module (kebab), named exports needed }
// ---------------------------------------------------------------------------

interface ImportInfo {
  module: string;
  named: string[];
}

const IMPORT_MAP: Record<string, ImportInfo> = {
  Button: { module: "button", named: ["Button"] },
  Card: {
    module: "card",
    named: [
      "Card",
      "CardHeader",
      "CardTitle",
      "CardDescription",
      "CardContent",
      "CardFooter",
    ],
  },
  Input: { module: "input", named: ["Input"] },
  Badge: { module: "badge", named: ["Badge"] },
  Switch: { module: "switch", named: ["Switch"] },
  Select: {
    module: "select",
    named: [
      "Select",
      "SelectTrigger",
      "SelectContent",
      "SelectItem",
      "SelectValue",
    ],
  },
  Separator: { module: "separator", named: ["Separator"] },
  Avatar: {
    module: "avatar",
    named: ["Avatar", "AvatarImage", "AvatarFallback"],
  },
  Tabs: {
    module: "tabs",
    named: ["Tabs", "TabsList", "TabsTrigger", "TabsContent"],
  },
  Progress: { module: "progress", named: ["Progress"] },
  Alert: {
    module: "alert",
    named: ["Alert", "AlertTitle", "AlertDescription"],
  },
  Field: {
    module: "field",
    named: ["Field", "FieldLabel"],
  },
};

// ---------------------------------------------------------------------------
// Element renderers — map Compose wrapper type → JSX output
// ---------------------------------------------------------------------------

type Renderer = (
  el: { type: string; props: Record<string, unknown>; children?: string[] },
  renderChildren: () => string,
  depth: number,
) => string;

function pad(depth: number): string {
  return " ".repeat(depth * 2);
}

/** Format a JSX prop value. */
function formatProp(key: string, value: unknown): string {
  if (typeof value === "string") return `${key}="${value}"`;
  if (typeof value === "boolean" && value) return key;
  if (typeof value === "boolean" && !value) return `${key}={false}`;
  return `${key}={${JSON.stringify(value)}}`;
}

/** Format all JSX props from a Record, filtering out internal keys. */
function formatProps(
  props: Record<string, unknown>,
  exclude: string[] = [],
): string {
  const skipKeys = new Set([...exclude, "children"]);
  return Object.entries(props)
    .filter(([k]) => !skipKeys.has(k))
    .map(([k, v]) => formatProp(k, v))
    .join(" ");
}

/** Wrap JSX in open/close tags with optional children. */
function wrapTag(
  tag: string,
  propsStr: string,
  children: string,
  depth: number,
): string {
  const p = pad(depth);
  const open = propsStr ? `<${tag} ${propsStr}>` : `<${tag}>`;
  if (!children) {
    if (propsStr) return `${p}<${tag} ${propsStr} />`;
    return `${p}<${tag} />`;
  }
  if (!children.includes("\n")) {
    return `${p}${open}${children}</${tag}>`;
  }
  return `${p}${open}\n${children}\n${p}</${tag}>`;
}

// Map of Compose wrapper type → custom renderer
const RENDERERS: Record<string, Renderer> = {
  Button: (el, renderChildren, depth) => {
    const label = el.props.label as string | undefined;
    const rest = formatProps(el.props, ["label"]);
    const childJSX = renderChildren();
    const inner = label || childJSX || "";
    return wrapTag("Button", rest, inner, depth);
  },

  Text: (el, _renderChildren, depth) => {
    const content = (el.props.content as string) || "";
    const variant = el.props.variant as string | undefined;
    const rest = formatProps(el.props, ["content", "variant"]);
    const cls = variant ? `className="${variant}"` : "";
    const allProps = [cls, rest].filter(Boolean).join(" ");
    return wrapTag("p", allProps, content, depth);
  },

  Heading: (el, _renderChildren, depth) => {
    const text =
      (el.props.text as string) || (el.props.children as string) || "";
    const level = (el.props.level as number) || 1;
    const tag = `h${Math.min(Math.max(level, 1), 6)}`;
    const rest = formatProps(el.props, ["text", "level", "children"]);
    return wrapTag(tag, rest, text, depth);
  },

  Input: (el, _renderChildren, depth) => {
    const label = el.props.label as string | undefined;
    const rest = formatProps(el.props, ["label"]);
    const p = pad(depth);
    if (label) {
      const lines = [
        `${p}<Field>`,
        `${pad(depth + 1)}<FieldLabel>${label}</FieldLabel>`,
        `${pad(depth + 1)}${rest ? `<Input ${rest} />` : "<Input />"}`,
        `${p}</Field>`,
      ];
      return lines.join("\n");
    }
    return `${p}${rest ? `<Input ${rest} />` : "<Input />"}`;
  },

  Card: (el, renderChildren, depth) => {
    const title = el.props.title as string | undefined;
    const description = el.props.description as string | undefined;
    const rest = formatProps(el.props, ["title", "description"]);
    const p = pad(depth);
    const childJSX = renderChildren();
    const lines: string[] = [];
    lines.push(rest ? `${p}<Card ${rest}>` : `${p}<Card>`);

    if (title || description) {
      lines.push(`${pad(depth + 1)}<CardHeader>`);
      if (title) {
        lines.push(`${pad(depth + 2)}<CardTitle>${title}</CardTitle>`);
      }
      if (description) {
        lines.push(
          `${pad(depth + 2)}<CardDescription>${description}</CardDescription>`,
        );
      }
      lines.push(`${pad(depth + 1)}</CardHeader>`);
    }

    if (childJSX) {
      lines.push(`${pad(depth + 1)}<CardContent>`);
      lines.push(childJSX);
      lines.push(`${pad(depth + 1)}</CardContent>`);
    }

    lines.push(`${p}</Card>`);
    return lines.join("\n");
  },

  Badge: (el, _renderChildren, depth) => {
    const text = (el.props.text as string) || "";
    const rest = formatProps(el.props, ["text"]);
    return wrapTag("Badge", rest, text, depth);
  },

  Switch: (el, _renderChildren, depth) => {
    const label = el.props.label as string | undefined;
    const rest = formatProps(el.props, ["label"]);
    const p = pad(depth);
    if (label) {
      return [
        `${p}<Field>`,
        `${pad(depth + 1)}<FieldLabel>${label}</FieldLabel>`,
        `${pad(depth + 1)}${rest ? `<Switch ${rest} />` : "<Switch />"}`,
        `${p}</Field>`,
      ].join("\n");
    }
    return `${p}${rest ? `<Switch ${rest} />` : "<Switch />"}`;
  },

  Select: (el, _renderChildren, depth) => {
    const options = el.props.options as
      | Array<{ label: string; value: string }>
      | undefined;
    const placeholder = el.props.placeholder as string | undefined;
    const rest = formatProps(el.props, ["options", "placeholder"]);
    const p = pad(depth);
    const lines: string[] = [];
    lines.push(rest ? `${p}<Select ${rest}>` : `${p}<Select>`);
    const triggerProps = placeholder ? ` placeholder="${placeholder}"` : "";
    lines.push(`${pad(depth + 1)}<SelectTrigger${triggerProps}>`);
    lines.push(`${pad(depth + 2)}<SelectValue />`);
    lines.push(`${pad(depth + 1)}</SelectTrigger>`);
    lines.push(`${pad(depth + 1)}<SelectContent>`);
    if (options) {
      for (const opt of options) {
        lines.push(
          `${pad(depth + 2)}<SelectItem value="${opt.value}">${opt.label}</SelectItem>`,
        );
      }
    }
    lines.push(`${pad(depth + 1)}</SelectContent>`);
    lines.push(`${p}</Select>`);
    return lines.join("\n");
  },

  Separator: (el, _renderChildren, depth) => {
    const rest = formatProps(el.props);
    const p = pad(depth);
    return rest ? `${p}<Separator ${rest} />` : `${p}<Separator />`;
  },

  Avatar: (el, _renderChildren, depth) => {
    const src = el.props.src as string | undefined;
    const alt = el.props.alt as string | undefined;
    const fallback = el.props.fallback as string | undefined;
    const rest = formatProps(el.props, ["src", "alt", "fallback"]);
    const p = pad(depth);
    const lines: string[] = [];
    lines.push(rest ? `${p}<Avatar ${rest}>` : `${p}<Avatar>`);
    if (src) {
      const altProp = alt ? ` alt="${alt}"` : "";
      lines.push(`${pad(depth + 1)}<AvatarImage src="${src}"${altProp} />`);
    }
    if (fallback) {
      lines.push(
        `${pad(depth + 1)}<AvatarFallback>${fallback}</AvatarFallback>`,
      );
    }
    lines.push(`${p}</Avatar>`);
    return lines.join("\n");
  },

  Tabs: (el, renderChildren, depth) => {
    const tabs = el.props.tabs as
      | Array<{ label: string; value: string }>
      | undefined;
    const defaultValue = el.props.defaultValue as string | undefined;
    const rest = formatProps(el.props, ["tabs", "defaultValue"]);
    const p = pad(depth);
    const lines: string[] = [];
    const dvProp = defaultValue
      ? ` defaultValue="${defaultValue}"`
      : tabs?.length
        ? ` defaultValue="${tabs[0].value}"`
        : "";
    lines.push(rest ? `${p}<Tabs${dvProp} ${rest}>` : `${p}<Tabs${dvProp}>`);
    if (tabs) {
      lines.push(`${pad(depth + 1)}<TabsList>`);
      for (const tab of tabs) {
        lines.push(
          `${pad(depth + 2)}<TabsTrigger value="${tab.value}">${tab.label}</TabsTrigger>`,
        );
      }
      lines.push(`${pad(depth + 1)}</TabsList>`);
    }
    const childJSX = renderChildren();
    if (childJSX) {
      lines.push(childJSX);
    }
    lines.push(`${p}</Tabs>`);
    return lines.join("\n");
  },

  Progress: (el, _renderChildren, depth) => {
    const rest = formatProps(el.props);
    const p = pad(depth);
    return rest ? `${p}<Progress ${rest} />` : `${p}<Progress />`;
  },

  Alert: (el, renderChildren, depth) => {
    const title = el.props.title as string | undefined;
    const description = el.props.description as string | undefined;
    const rest = formatProps(el.props, ["title", "description"]);
    const p = pad(depth);
    const lines: string[] = [];
    lines.push(rest ? `${p}<Alert ${rest}>` : `${p}<Alert>`);
    if (title) {
      lines.push(`${pad(depth + 1)}<AlertTitle>${title}</AlertTitle>`);
    }
    if (description) {
      lines.push(
        `${pad(depth + 1)}<AlertDescription>${description}</AlertDescription>`,
      );
    }
    const childJSX = renderChildren();
    if (childJSX) {
      lines.push(childJSX);
    }
    lines.push(`${p}</Alert>`);
    return lines.join("\n");
  },

  Flex: (el, renderChildren, depth) => {
    return layoutRenderer("flex", el, renderChildren, depth);
  },
  Stack: (el, renderChildren, depth) => {
    return layoutRenderer("flex flex-col", el, renderChildren, depth);
  },
  Grid: (el, renderChildren, depth) => {
    return layoutRenderer("grid", el, renderChildren, depth);
  },
};

function layoutRenderer(
  base: string,
  el: { type: string; props: Record<string, unknown>; children?: string[] },
  renderChildren: () => string,
  depth: number,
): string {
  const gap = el.props.gap as string | number | undefined;
  const className = el.props.className as string | undefined;
  const cols = el.props.cols as number | undefined;
  const parts = [base];
  if (gap !== undefined) parts.push(`gap-${gap}`);
  if (cols !== undefined) parts.push(`grid-cols-${cols}`);
  if (className) parts.push(className);
  const cls = parts.join(" ");
  const rest = formatProps(el.props, ["gap", "className", "cols", "direction"]);
  const allProps = [`className="${cls}"`, rest].filter(Boolean).join(" ");
  const childJSX = renderChildren();
  return wrapTag("div", allProps, childJSX, depth);
}

// ---------------------------------------------------------------------------
// Import collector — tracks which named exports are actually needed
// ---------------------------------------------------------------------------

class ImportCollector {
  private used = new Map<string, Set<string>>(); // module → named set

  /** Register that a named export from a module is used. */
  add(module: string, names: string[]): void {
    let set = this.used.get(module);
    if (!set) {
      set = new Set();
      this.used.set(module, set);
    }
    for (const n of names) set.add(n);
  }

  /** Register usage for a Compose element type. */
  addForType(type: string, usedNames: string[]): void {
    const info = IMPORT_MAP[type];
    if (info) {
      this.add(info.module, usedNames);
    } else {
      // Unknown component — import by type name from kebab module
      this.add(toKebabCase(type), [type]);
    }
  }

  /** Generate import statements. */
  generate(style: "registry" | "package", prefix: string): string {
    const sorted = Array.from(this.used.entries()).sort(([a], [b]) =>
      a.localeCompare(b),
    );
    return sorted
      .map(([mod, names]) => {
        const sortedNames = Array.from(names).sort();
        const source =
          style === "package" ? `@prototyperco/ui` : `${prefix}/${mod}`;
        if (sortedNames.length === 1) {
          return `import { ${sortedNames[0]} } from "${source}";`;
        }
        return `import { ${sortedNames.join(", ")} } from "${source}";`;
      })
      .join("\n");
  }
}

// ---------------------------------------------------------------------------
// Core: specToReact
// ---------------------------------------------------------------------------

export function specToReact(spec: Spec, options?: CodegenOptions): string {
  const componentName = options?.componentName || "GeneratedUI";
  const importStyle = options?.importStyle || "registry";
  const importPrefix = options?.importPrefix || "@/registry/ui";

  // Handle empty spec
  if (!spec.root || !spec.elements || Object.keys(spec.elements).length === 0) {
    return `"use client";\n\nexport function ${componentName}() {\n  return null;\n}\n`;
  }

  const collector = new ImportCollector();

  function renderElement(key: string, depth: number): string {
    const el = spec.elements[key];
    if (!el) return "";

    const renderer = RENDERERS[el.type];

    // Collect child JSX as a callable
    const renderChildren = (): string => {
      if (!el.children || el.children.length === 0) return "";
      return el.children
        .map((k) => renderElement(k, depth + 1))
        .filter(Boolean)
        .join("\n");
    };

    if (renderer) {
      // Track the actual imports used by this renderer
      trackImports(el, collector);
      return renderer(el, renderChildren, depth);
    }

    // Fallback: render as generic <ComponentName {...props}>
    collector.addForType(el.type, [el.type]);
    const childrenProp = el.props?.children;
    const propsStr = formatProps(el.props);
    const childJSX = renderChildren();
    const inner =
      childJSX || (typeof childrenProp === "string" ? childrenProp : "");
    return wrapTag(el.type, propsStr, inner, depth);
  }

  const jsx = renderElement(spec.root, 2);
  const imports = collector.generate(importStyle, importPrefix);

  const parts: string[] = [`"use client";`];
  if (imports) {
    parts.push("", imports);
  }
  parts.push(
    "",
    `export function ${componentName}() {`,
    `  return (`,
    jsx,
    `  );`,
    `}`,
    "",
  );

  return parts.join("\n");
}

// ---------------------------------------------------------------------------
// Import tracking — figure out which named exports each renderer uses
// ---------------------------------------------------------------------------

function trackImports(
  el: { type: string; props: Record<string, unknown>; children?: string[] },
  collector: ImportCollector,
): void {
  const type = el.type;

  switch (type) {
    case "Button":
      collector.addForType("Button", ["Button"]);
      break;

    case "Text":
      // Text renders as <p>, no component import
      break;

    case "Heading":
      // Heading renders as <h1>-<h6>, no component import
      break;

    case "Input": {
      const names = ["Input"];
      if (el.props.label) {
        const fieldInfo = IMPORT_MAP["Field"];
        if (fieldInfo) collector.add(fieldInfo.module, ["Field", "FieldLabel"]);
      }
      collector.addForType("Input", names);
      break;
    }

    case "Card": {
      const names = ["Card"];
      if (el.props.title) names.push("CardHeader", "CardTitle");
      if (el.props.description) {
        if (!names.includes("CardHeader")) names.push("CardHeader");
        names.push("CardDescription");
      }
      if (el.children && el.children.length > 0) names.push("CardContent");
      collector.addForType("Card", names);
      break;
    }

    case "Badge":
      collector.addForType("Badge", ["Badge"]);
      break;

    case "Switch": {
      collector.addForType("Switch", ["Switch"]);
      if (el.props.label) {
        const fieldInfo = IMPORT_MAP["Field"];
        if (fieldInfo) collector.add(fieldInfo.module, ["Field", "FieldLabel"]);
      }
      break;
    }

    case "Select": {
      const names = ["Select", "SelectTrigger", "SelectContent", "SelectValue"];
      if (
        el.props.options &&
        Array.isArray(el.props.options) &&
        el.props.options.length > 0
      ) {
        names.push("SelectItem");
      }
      collector.addForType("Select", names);
      break;
    }

    case "Separator":
      collector.addForType("Separator", ["Separator"]);
      break;

    case "Avatar": {
      const names = ["Avatar"];
      if (el.props.src) names.push("AvatarImage");
      if (el.props.fallback) names.push("AvatarFallback");
      collector.addForType("Avatar", names);
      break;
    }

    case "Tabs": {
      const names = ["Tabs"];
      if (el.props.tabs) names.push("TabsList", "TabsTrigger");
      if (el.children && el.children.length > 0) {
        // TabsContent might be used for child panels
      }
      collector.addForType("Tabs", names);
      break;
    }

    case "Progress":
      collector.addForType("Progress", ["Progress"]);
      break;

    case "Alert": {
      const names = ["Alert"];
      if (el.props.title) names.push("AlertTitle");
      if (el.props.description) names.push("AlertDescription");
      collector.addForType("Alert", names);
      break;
    }

    case "Flex":
    case "Stack":
    case "Grid":
      // These render as plain <div>, no component import
      break;

    default:
      collector.addForType(type, [type]);
      break;
  }
}
