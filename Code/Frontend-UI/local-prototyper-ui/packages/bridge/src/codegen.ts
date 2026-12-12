// =============================================================================
// Spec → React Code Generator (bridge-local copy)
// =============================================================================
// Converts a Compose flat spec into production-ready React/TSX using real
// Prototyper UI components. Layout primitives (Section, Row, Columns, Stack)
// are rendered as plain HTML + Tailwind classes.

import type { Spec } from "./types.js";

// ---------------------------------------------------------------------------
// Public types
// ---------------------------------------------------------------------------

export interface CodegenOptions {
  componentName?: string;
  importStyle?: "registry" | "package";
  importPrefix?: string;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function toKebabCase(name: string): string {
  return name
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();
}

function toPascalCase(name: string): string {
  return name
    .split("-")
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join("");
}

function pad(depth: number): string {
  return " ".repeat(depth * 2);
}

function formatProp(key: string, value: unknown): string {
  if (typeof value === "string") return `${key}="${value}"`;
  if (typeof value === "boolean" && value) return key;
  if (typeof value === "boolean" && !value) return `${key}={false}`;
  return `${key}={${JSON.stringify(value)}}`;
}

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

// ---------------------------------------------------------------------------
// Import mapping — only REAL Prototyper UI components
// ---------------------------------------------------------------------------

interface ImportInfo {
  module: string;
  named: string[];
}

const IMPORT_MAP: Record<string, ImportInfo> = {
  // Layout primitives
  Section: { module: "section", named: ["Section"] },
  Row: { module: "row", named: ["Row"] },
  Columns: { module: "columns", named: ["Columns"] },
  Stack: { module: "stack", named: ["Stack"] },
  Container: { module: "container", named: ["Container"] },
  // UI components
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
  Input: { module: "text-field", named: ["Input"] },
  Textarea: { module: "textarea", named: ["Textarea"] },
  Badge: { module: "badge", named: ["Badge"] },
  Switch: { module: "switch", named: ["Switch", "SwitchTrack", "SwitchThumb"] },
  Checkbox: {
    module: "checkbox",
    named: ["Checkbox", "CheckboxControl", "CheckboxIndicator"],
  },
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
  Field: { module: "field", named: ["Field", "FieldLabel"] },
  RadioGroup: {
    module: "radio-group",
    named: ["RadioGroup", "RadioGroupItem"],
  },
  Slider: {
    module: "slider",
    named: [
      "Slider",
      "SliderControl",
      "SliderTrack",
      "SliderIndicator",
      "SliderThumb",
    ],
  },
  Accordion: {
    module: "accordion",
    named: [
      "Accordion",
      "AccordionItem",
      "AccordionTrigger",
      "AccordionContent",
    ],
  },
};

// ---------------------------------------------------------------------------
// Layout helpers — convert Compose layout props to Tailwind classes
// ---------------------------------------------------------------------------

const SECTION_BG: Record<string, string> = {
  none: "bg-background",
  surface: "bg-surface",
  "surface-secondary": "bg-surface-secondary",
  muted: "bg-muted",
};

const SECTION_PADDING: Record<string, string> = {
  none: "",
  sm: "py-4 px-4",
  md: "py-6 px-4",
  lg: "py-10 px-4",
  xl: "py-16 px-4",
};

const GAP_MAP: Record<number, string> = {
  0: "gap-0",
  1: "gap-1",
  2: "gap-2",
  3: "gap-3",
  4: "gap-4",
  5: "gap-5",
  6: "gap-6",
  8: "gap-8",
  10: "gap-10",
  12: "gap-12",
};

const TEXT_VARIANT_MAP: Record<string, string> = {
  body: "",
  lead: "text-lg text-muted-foreground",
  muted: "text-sm text-muted-foreground",
  small: "text-sm",
  caption: "text-xs text-muted-foreground",
};

// ---------------------------------------------------------------------------
// Element renderers
// ---------------------------------------------------------------------------

type Renderer = (
  el: { type: string; props: Record<string, unknown>; children?: string[] },
  renderChildren: () => string,
  depth: number,
  collector: ImportCollector,
) => string;

const RENDERERS: Record<string, Renderer> = {
  // ── Text & headings ─────────────────────────────────────────────────────

  Text: (el, _renderChildren, depth) => {
    const content = (el.props.content as string) || "";
    const variant = el.props.variant as string | undefined;
    const cls = TEXT_VARIANT_MAP[variant || "body"] || "";
    return wrapTag("p", cls ? `className="${cls}"` : "", content, depth);
  },

  Heading: (el, _renderChildren, depth) => {
    const text = (el.props.text as string) || "";
    const level = (el.props.level as number) || 1;
    const tag = `h${Math.min(Math.max(level, 1), 6)}`;
    const cls =
      level === 1
        ? "text-3xl font-bold tracking-tight"
        : level === 2
          ? "text-2xl font-semibold tracking-tight"
          : level === 3
            ? "text-xl font-semibold"
            : "";
    return wrapTag(tag, cls ? `className="${cls}"` : "", text, depth);
  },

  // ── Icons → lucide-react ────────────────────────────────────────────────

  Icon: (el, _renderChildren, depth, collector) => {
    const name = (el.props.name as string) || "circle";
    const size = (el.props.size as number) || 16;
    const className = el.props.className as string | undefined;
    const pascal = toPascalCase(name);
    collector.addLucide(pascal);
    const sizeClass =
      size <= 16
        ? "size-4"
        : size <= 20
          ? "size-5"
          : size <= 24
            ? "size-6"
            : `size-[${size}px]`;
    const cls = className ? `${sizeClass} ${className}` : sizeClass;
    return `${pad(depth)}<${pascal} className="${cls}" />`;
  },

  // ── UI components → real Prototyper UI imports ──────────────────────────

  Button: (el, _renderChildren, depth) => {
    const label = el.props.label as string | undefined;
    const icon = el.props.icon as string | undefined;
    const rest = formatProps(el.props, ["label", "icon", "iconPosition"]);
    // For simplicity, just render the label. Icon would need lucide import.
    return wrapTag("Button", rest, label || "", depth);
  },

  Card: (el, renderChildren, depth, collector) => {
    const title = el.props.title as string | undefined;
    const description = el.props.description as string | undefined;
    const icon = el.props.icon as string | undefined;
    const rest = formatProps(el.props, ["title", "description", "icon"]);
    const p = pad(depth);
    const childJSX = renderChildren();
    const lines: string[] = [];
    lines.push(rest ? `${p}<Card ${rest}>` : `${p}<Card>`);
    if (title || description || icon) {
      lines.push(`${pad(depth + 1)}<CardHeader>`);
      if (icon) {
        const pascal = toPascalCase(icon);
        collector.addLucide(pascal);
        lines.push(
          `${pad(depth + 2)}<${pascal} className="size-5 text-muted-foreground" />`,
        );
      }
      if (title) lines.push(`${pad(depth + 2)}<CardTitle>${title}</CardTitle>`);
      if (description)
        lines.push(
          `${pad(depth + 2)}<CardDescription>${description}</CardDescription>`,
        );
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

  Input: (el, _renderChildren, depth) => {
    const label = el.props.label as string | undefined;
    const rest = formatProps(el.props, ["label"]);
    const p = pad(depth);
    if (label) {
      return [
        `${p}<Field>`,
        `${pad(depth + 1)}<FieldLabel>${label}</FieldLabel>`,
        `${pad(depth + 1)}${rest ? `<Input ${rest} />` : "<Input />"}`,
        `${p}</Field>`,
      ].join("\n");
    }
    return `${p}${rest ? `<Input ${rest} />` : "<Input />"}`;
  },

  Textarea: (el, _renderChildren, depth) => {
    const label = el.props.label as string | undefined;
    const rest = formatProps(el.props, ["label"]);
    const p = pad(depth);
    if (label) {
      return [
        `${p}<Field>`,
        `${pad(depth + 1)}<FieldLabel>${label}</FieldLabel>`,
        `${pad(depth + 1)}${rest ? `<Textarea ${rest} />` : "<Textarea />"}`,
        `${p}</Field>`,
      ].join("\n");
    }
    return `${p}${rest ? `<Textarea ${rest} />` : "<Textarea />"}`;
  },

  Switch: (el, _renderChildren, depth) => {
    const label = el.props.label as string | undefined;
    const checked = el.props.checked as boolean | undefined;
    const p = pad(depth);
    const checkedProp = checked ? " defaultChecked" : "";
    if (label) {
      return [
        `${p}<Field>`,
        `${pad(depth + 1)}<div className="flex items-center justify-between">`,
        `${pad(depth + 2)}<FieldLabel>${label}</FieldLabel>`,
        `${pad(depth + 2)}<Switch${checkedProp}>`,
        `${pad(depth + 3)}<SwitchTrack>`,
        `${pad(depth + 4)}<SwitchThumb />`,
        `${pad(depth + 3)}</SwitchTrack>`,
        `${pad(depth + 2)}</Switch>`,
        `${pad(depth + 1)}</div>`,
        `${p}</Field>`,
      ].join("\n");
    }
    return [
      `${p}<Switch${checkedProp}>`,
      `${pad(depth + 1)}<SwitchTrack>`,
      `${pad(depth + 2)}<SwitchThumb />`,
      `${pad(depth + 1)}</SwitchTrack>`,
      `${p}</Switch>`,
    ].join("\n");
  },

  Checkbox: (el, _renderChildren, depth) => {
    const label = el.props.label as string | undefined;
    const checked = el.props.checked as boolean | undefined;
    const p = pad(depth);
    const checkedProp = checked ? " defaultChecked" : "";
    if (label) {
      return [
        `${p}<Field>`,
        `${pad(depth + 1)}<div className="flex items-center gap-2">`,
        `${pad(depth + 2)}<Checkbox${checkedProp}>`,
        `${pad(depth + 3)}<CheckboxControl>`,
        `${pad(depth + 4)}<CheckboxIndicator />`,
        `${pad(depth + 3)}</CheckboxControl>`,
        `${pad(depth + 2)}</Checkbox>`,
        `${pad(depth + 2)}<FieldLabel>${label}</FieldLabel>`,
        `${pad(depth + 1)}</div>`,
        `${p}</Field>`,
      ].join("\n");
    }
    return [
      `${p}<Checkbox${checkedProp}>`,
      `${pad(depth + 1)}<CheckboxControl>`,
      `${pad(depth + 2)}<CheckboxIndicator />`,
      `${pad(depth + 1)}</CheckboxControl>`,
      `${p}</Checkbox>`,
    ].join("\n");
  },

  Select: (el, _renderChildren, depth) => {
    const options = el.props.options as
      | Array<{ label: string; value: string }>
      | undefined;
    const placeholder = el.props.placeholder as string | undefined;
    const label = el.props.label as string | undefined;
    const p = pad(depth);
    const lines: string[] = [];
    if (label) {
      lines.push(`${p}<Field>`);
      lines.push(`${pad(depth + 1)}<FieldLabel>${label}</FieldLabel>`);
    }
    const d = label ? depth + 1 : depth;
    lines.push(`${pad(d)}<Select>`);
    const triggerProps = placeholder ? ` placeholder="${placeholder}"` : "";
    lines.push(`${pad(d + 1)}<SelectTrigger${triggerProps}>`);
    lines.push(`${pad(d + 2)}<SelectValue />`);
    lines.push(`${pad(d + 1)}</SelectTrigger>`);
    lines.push(`${pad(d + 1)}<SelectContent>`);
    if (options) {
      for (const opt of options) {
        lines.push(
          `${pad(d + 2)}<SelectItem value="${opt.value}">${opt.label}</SelectItem>`,
        );
      }
    }
    lines.push(`${pad(d + 1)}</SelectContent>`);
    lines.push(`${pad(d)}</Select>`);
    if (label) lines.push(`${p}</Field>`);
    return lines.join("\n");
  },

  Separator: (_el, _renderChildren, depth) => {
    return `${pad(depth)}<Separator />`;
  },

  Avatar: (el, _renderChildren, depth) => {
    const src = el.props.src as string | undefined;
    const alt = el.props.alt as string | undefined;
    const fallback = el.props.fallback as string | undefined;
    const size = el.props.size as string | undefined;
    const p = pad(depth);
    const sizeClass =
      size === "sm" ? "size-8" : size === "lg" ? "size-12" : "size-10";
    const lines: string[] = [];
    lines.push(`${p}<Avatar className="${sizeClass}">`);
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
    const value =
      (el.props.value as string) ||
      (el.props.defaultValue as string) ||
      tabs?.[0]?.value;
    const p = pad(depth);
    const lines: string[] = [];
    lines.push(value ? `${p}<Tabs defaultValue="${value}">` : `${p}<Tabs>`);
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
    if (childJSX) lines.push(childJSX);
    lines.push(`${p}</Tabs>`);
    return lines.join("\n");
  },

  Progress: (el, _renderChildren, depth) => {
    const value = el.props.value as number | undefined;
    const label = el.props.label as string | undefined;
    const p = pad(depth);
    if (label) {
      return [
        `${p}<div>`,
        `${pad(depth + 1)}<div className="flex justify-between text-sm mb-1">`,
        `${pad(depth + 2)}<span>${label}</span>`,
        `${pad(depth + 2)}<span className="text-muted-foreground">${value ?? 0}%</span>`,
        `${pad(depth + 1)}</div>`,
        `${pad(depth + 1)}<Progress value={${value ?? 0}} />`,
        `${p}</div>`,
      ].join("\n");
    }
    return `${p}<Progress value={${value ?? 0}} />`;
  },

  Alert: (el, renderChildren, depth) => {
    const title = el.props.title as string | undefined;
    const description = el.props.description as string | undefined;
    const rest = formatProps(el.props, ["title", "description"]);
    const p = pad(depth);
    const lines: string[] = [];
    lines.push(rest ? `${p}<Alert ${rest}>` : `${p}<Alert>`);
    if (title) lines.push(`${pad(depth + 1)}<AlertTitle>${title}</AlertTitle>`);
    if (description)
      lines.push(
        `${pad(depth + 1)}<AlertDescription>${description}</AlertDescription>`,
      );
    const childJSX = renderChildren();
    if (childJSX) lines.push(childJSX);
    lines.push(`${p}</Alert>`);
    return lines.join("\n");
  },

  RadioGroup: (el, _renderChildren, depth) => {
    const options = el.props.options as
      | Array<{ label: string; value: string }>
      | undefined;
    const label = el.props.label as string | undefined;
    const p = pad(depth);
    const lines: string[] = [];
    if (label) {
      lines.push(`${p}<Field>`);
      lines.push(`${pad(depth + 1)}<FieldLabel>${label}</FieldLabel>`);
    }
    const d = label ? depth + 1 : depth;
    lines.push(`${pad(d)}<RadioGroup>`);
    if (options) {
      for (const opt of options) {
        lines.push(
          `${pad(d + 1)}<RadioGroupItem value="${opt.value}" label="${opt.label}" />`,
        );
      }
    }
    lines.push(`${pad(d)}</RadioGroup>`);
    if (label) lines.push(`${p}</Field>`);
    return lines.join("\n");
  },

  // Fallback layout renderers
  Flex: (el, renderChildren, depth) => {
    const gap = GAP_MAP[(el.props.gap as number) ?? 4] || `gap-${el.props.gap}`;
    return wrapTag("div", `className="flex ${gap}"`, renderChildren(), depth);
  },

  Grid: (el, renderChildren, depth) => {
    const gap = GAP_MAP[(el.props.gap as number) ?? 4] || `gap-${el.props.gap}`;
    const cols = el.props.cols as number | undefined;
    const colCls = cols ? ` grid-cols-${cols}` : "";
    return wrapTag(
      "div",
      `className="grid${colCls} ${gap}"`,
      renderChildren(),
      depth,
    );
  },
};

// ---------------------------------------------------------------------------
// Import collector
// ---------------------------------------------------------------------------

class ImportCollector {
  private used = new Map<string, Set<string>>();
  private lucideIcons = new Set<string>();

  add(module: string, names: string[]): void {
    let set = this.used.get(module);
    if (!set) {
      set = new Set();
      this.used.set(module, set);
    }
    for (const n of names) set.add(n);
  }

  addForType(type: string, usedNames: string[]): void {
    const info = IMPORT_MAP[type];
    if (info) {
      this.add(info.module, usedNames);
    } else {
      this.add(toKebabCase(type), [type]);
    }
  }

  addLucide(name: string): void {
    this.lucideIcons.add(name);
  }

  generate(style: "registry" | "package", prefix: string): string {
    const lines: string[] = [];

    // lucide-react icons
    if (this.lucideIcons.size > 0) {
      const sorted = Array.from(this.lucideIcons).sort();
      lines.push(`import { ${sorted.join(", ")} } from "lucide-react";`);
    }

    // UI component imports
    const sorted = Array.from(this.used.entries()).sort(([a], [b]) =>
      a.localeCompare(b),
    );
    for (const [mod, names] of sorted) {
      const sortedNames = Array.from(names).sort();
      const source =
        style === "package" ? `@prototyperco/ui` : `${prefix}/${mod}`;
      lines.push(
        sortedNames.length === 1
          ? `import { ${sortedNames[0]} } from "${source}";`
          : `import { ${sortedNames.join(", ")} } from "${source}";`,
      );
    }

    return lines.join("\n");
  }
}

// ---------------------------------------------------------------------------
// Import tracking
// ---------------------------------------------------------------------------

function trackImports(
  el: { type: string; props: Record<string, unknown>; children?: string[] },
  collector: ImportCollector,
): void {
  const type = el.type;

  // Text/Heading/Icon don't need component imports (rendered as HTML / lucide)
  if (["Text", "Heading", "Icon", "Flex", "Grid"].includes(type)) {
    return;
  }

  // Layout primitives — import from registry
  if (["Section", "Stack", "Row", "Columns", "Container"].includes(type)) {
    collector.addForType(type, [type]);
    return;
  }

  switch (type) {
    case "Button":
      collector.addForType("Button", ["Button"]);
      if (el.props.icon)
        collector.addLucide(toPascalCase(el.props.icon as string));
      break;
    case "Input": {
      collector.addForType("Input", ["Input"]);
      if (el.props.label) {
        collector.addForType("Field", ["Field", "FieldLabel"]);
      }
      break;
    }
    case "Textarea": {
      collector.addForType("Textarea", ["Textarea"]);
      if (el.props.label) {
        collector.addForType("Field", ["Field", "FieldLabel"]);
      }
      break;
    }
    case "Card": {
      const names: string[] = ["Card"];
      if (el.props.title) names.push("CardHeader", "CardTitle");
      if (el.props.description) {
        if (!names.includes("CardHeader")) names.push("CardHeader");
        names.push("CardDescription");
      }
      if (el.props.icon) {
        if (!names.includes("CardHeader")) names.push("CardHeader");
      }
      if (el.children && el.children.length > 0) names.push("CardContent");
      collector.addForType("Card", names);
      break;
    }
    case "Badge":
      collector.addForType("Badge", ["Badge"]);
      break;
    case "Switch":
      collector.addForType("Switch", ["Switch", "SwitchTrack", "SwitchThumb"]);
      if (el.props.label)
        collector.addForType("Field", ["Field", "FieldLabel"]);
      break;
    case "Checkbox":
      collector.addForType("Checkbox", [
        "Checkbox",
        "CheckboxControl",
        "CheckboxIndicator",
      ]);
      if (el.props.label)
        collector.addForType("Field", ["Field", "FieldLabel"]);
      break;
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
      if (el.props.label)
        collector.addForType("Field", ["Field", "FieldLabel"]);
      break;
    }
    case "Separator":
      collector.addForType("Separator", ["Separator"]);
      break;
    case "Avatar": {
      const names: string[] = ["Avatar"];
      if (el.props.src) names.push("AvatarImage");
      if (el.props.fallback) names.push("AvatarFallback");
      collector.addForType("Avatar", names);
      break;
    }
    case "Tabs": {
      const names: string[] = ["Tabs"];
      if (el.props.tabs) names.push("TabsList", "TabsTrigger");
      collector.addForType("Tabs", names);
      break;
    }
    case "Progress":
      collector.addForType("Progress", ["Progress"]);
      break;
    case "Alert": {
      const names: string[] = ["Alert"];
      if (el.props.title) names.push("AlertTitle");
      if (el.props.description) names.push("AlertDescription");
      collector.addForType("Alert", names);
      break;
    }
    case "RadioGroup":
      collector.addForType("RadioGroup", ["RadioGroup", "RadioGroupItem"]);
      if (el.props.label)
        collector.addForType("Field", ["Field", "FieldLabel"]);
      break;
    default:
      collector.addForType(type, [type]);
      break;
  }
}

// ---------------------------------------------------------------------------
// Public API: specToReact
// ---------------------------------------------------------------------------

export function specToReact(spec: Spec, options?: CodegenOptions): string {
  const componentName = options?.componentName || "GeneratedUI";
  const importStyle = options?.importStyle || "registry";
  const importPrefix = options?.importPrefix || "@/registry/ui";

  if (!spec.root || !spec.elements || Object.keys(spec.elements).length === 0) {
    return `"use client";\n\nexport function ${componentName}() {\n  return null;\n}\n`;
  }

  const collector = new ImportCollector();

  function renderElement(key: string, depth: number): string {
    const el = spec.elements[key];
    if (!el) return "";

    const renderer = RENDERERS[el.type];
    const renderChildren = (): string => {
      if (!el.children || el.children.length === 0) return "";
      return el.children
        .map((k) => renderElement(k, depth + 1))
        .filter(Boolean)
        .join("\n");
    };

    if (renderer) {
      trackImports(el, collector);
      return renderer(el, renderChildren, depth, collector);
    }

    // Fallback: try to render as a component
    collector.addForType(el.type, [el.type]);
    const propsStr = formatProps(el.props);
    const childJSX = renderChildren();
    return wrapTag(el.type, propsStr, childJSX, depth);
  }

  const jsx = renderElement(spec.root, 2);
  const imports = collector.generate(importStyle, importPrefix);

  const parts: string[] = [`"use client";`];
  if (imports) parts.push("", imports);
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
