/**
 * Generates Compose wrapper components from registry catalog metadata.
 *
 * A wrapper bridges a standard React component into the Compose rendering
 * system by mapping catalog props/events to the component's React API.
 */

export interface WrapperGeneratorInput {
  /** Component name (PascalCase) */
  componentName: string;
  /** Import path for the component (e.g., "@/components/proto/fancy-card") */
  importPath: string;
  /** Catalog from registry JSON */
  catalog: {
    props: Record<string, unknown>; // JSON Schema
    events: Array<
      string | { name: string; description?: string; payload?: string }
    >;
    slots: string[];
    example: Record<string, unknown>;
  };
}

/**
 * Map common Compose event names to React handler prop names.
 */
const EVENT_TO_HANDLER: Record<string, string> = {
  press: "onClick",
  click: "onClick",
  change: "onChange",
  submit: "onSubmit",
  focus: "onFocus",
  blur: "onBlur",
  input: "onInput",
  keydown: "onKeyDown",
  keyup: "onKeyUp",
  mouseenter: "onMouseEnter",
  mouseleave: "onMouseLeave",
};

/** Convert a string to PascalCase */
function toPascalCase(s: string): string {
  return s
    .replace(/[-_]+(.)/g, (_, c: string) => c.toUpperCase())
    .replace(/^(.)/, (_, c: string) => c.toUpperCase());
}

/** Get the React handler prop name for an event */
function eventToHandlerProp(eventName: string): string {
  const mapped = EVENT_TO_HANDLER[eventName.toLowerCase()];
  if (mapped) return mapped;
  return `on${toPascalCase(eventName)}`;
}

/** Extract prop names from a JSON Schema properties object */
function extractPropNames(schema: Record<string, unknown>): string[] {
  const properties = schema.properties as Record<string, unknown> | undefined;
  if (!properties || typeof properties !== "object") return [];
  return Object.keys(properties);
}

/** Normalize event entries to a uniform string list */
function normalizeEvents(
  events: WrapperGeneratorInput["catalog"]["events"],
): string[] {
  return events.map((e) => (typeof e === "string" ? e : e.name));
}

/**
 * Generate a Compose wrapper component file as a string.
 *
 * The wrapper:
 * 1. Imports the original component
 * 2. Spreads catalog props onto the component
 * 3. Maps events to React handler props via emit()
 * 4. Passes children through if slots exist
 */
export function generateWrapper(input: WrapperGeneratorInput): string {
  const { componentName, importPath, catalog } = input;
  const wrapperName = `${componentName}Wrapper`;

  const propNames = extractPropNames(catalog.props);
  const eventNames = normalizeEvents(catalog.events);
  const hasChildren = catalog.slots.length > 0;

  // Build the prop assignments
  const propAssignments = propNames.map(
    (name) => `      ${name}={props.${name}}`,
  );

  // Build the event handler assignments
  const eventAssignments = eventNames.map((eventName) => {
    const handlerProp = eventToHandlerProp(eventName);
    return `      ${handlerProp}={() => emit("${eventName}")}`;
  });

  const allAssignments = [...propAssignments, ...eventAssignments];

  // Build children
  const childrenContent = hasChildren ? "\n      {children}\n    " : " /";

  // Build the JSX
  let jsx: string;
  if (allAssignments.length === 0 && !hasChildren) {
    jsx = `    <${componentName} />`;
  } else if (allAssignments.length === 0 && hasChildren) {
    jsx = `    <${componentName}>\n      {children}\n    </${componentName}>`;
  } else if (hasChildren) {
    jsx = `    <${componentName}\n${allAssignments.join("\n")}\n    >\n      {children}\n    </${componentName}>`;
  } else {
    jsx = `    <${componentName}\n${allAssignments.join("\n")}\n    />`;
  }

  // Build the function params
  const params = hasChildren ? "{ props, emit, children }" : "{ props, emit }";

  const lines: string[] = [
    `"use client"`,
    ``,
    `import { ${componentName} } from "${importPath}"`,
    `import type { RenderProps, EmitFn } from "@prototyperco/compose/react"`,
    ``,
    `export function ${wrapperName}(${params}: RenderProps) {`,
    `  return (`,
    jsx,
    `  )`,
    `}`,
    ``,
  ];

  return lines.join("\n");
}
