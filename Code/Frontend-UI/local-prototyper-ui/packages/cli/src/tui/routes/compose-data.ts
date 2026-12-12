// ---------------------------------------------------------------------------
// Pure data and helpers for the compose screen — no React / @opentui imports
// so these can be tested in plain Node/vitest without renderer dependencies.
// ---------------------------------------------------------------------------

/**
 * A node in a Compose spec. Each node has a component type, optional props,
 * and optional children.
 */
export interface SpecNode {
  type: string;
  props?: Record<string, unknown>;
  children?: SpecNode[] | string;
}

/**
 * Top-level Compose spec shape.
 */
export interface ComposeSpec {
  component: SpecNode;
}

/**
 * Default sample spec pre-populated in the editor.
 */
export const SAMPLE_SPEC: ComposeSpec = {
  component: {
    type: "Card",
    props: { className: "p-6" },
    children: [
      {
        type: "CardHeader",
        children: [
          { type: "CardTitle", children: "Welcome" },
          {
            type: "CardDescription",
            children: "Get started with Prototyper UI",
          },
        ],
      },
      {
        type: "CardContent",
        children: [
          {
            type: "Button",
            props: { variant: "default", size: "md" },
            children: "Click me",
          },
        ],
      },
    ],
  },
};

/**
 * Result of validating a spec JSON string.
 */
export interface ValidateResult {
  valid: boolean;
  error?: string;
  tree?: string;
}

/**
 * Format a single tree node at the given indent depth.
 * Returns a line like: "  Button variant="default" size="md"
 */
export function formatTreeNode(node: SpecNode, depth: number): string {
  const indent = "  ".repeat(depth);
  let line = `${indent}${node.type}`;

  if (node.props && Object.keys(node.props).length > 0) {
    const propStr = Object.entries(node.props)
      .map(([k, v]) => `${k}=${JSON.stringify(v)}`)
      .join(" ");
    line += ` ${propStr}`;
  }

  return line;
}

/**
 * Convert a spec node into an indented text tree representation.
 */
export function specToTree(node: SpecNode, depth: number = 0): string {
  const lines: string[] = [];
  lines.push(formatTreeNode(node, depth));

  if (typeof node.children === "string") {
    lines.push(`${"  ".repeat(depth + 1)}"${node.children}"`);
  } else if (Array.isArray(node.children)) {
    for (const child of node.children) {
      lines.push(specToTree(child, depth + 1));
    }
  }

  return lines.join("\n");
}

/**
 * Convert a spec to a JSX string representation.
 */
function specNodeToJSX(node: SpecNode, depth: number = 0): string {
  const indent = "  ".repeat(depth);
  const propsStr = node.props
    ? " " +
      Object.entries(node.props)
        .map(([k, v]) =>
          typeof v === "string" ? `${k}="${v}"` : `${k}={${JSON.stringify(v)}}`,
        )
        .join(" ")
    : "";

  if (typeof node.children === "string") {
    return `${indent}<${node.type}${propsStr}>${node.children}</${node.type}>`;
  }

  if (!node.children || node.children.length === 0) {
    return `${indent}<${node.type}${propsStr} />`;
  }

  const childLines = node.children
    .map((child) => specNodeToJSX(child, depth + 1))
    .join("\n");

  return `${indent}<${node.type}${propsStr}>\n${childLines}\n${indent}</${node.type}>`;
}

/**
 * Convert a full ComposeSpec to JSX code.
 */
export function specToJSX(spec: ComposeSpec): string {
  return specNodeToJSX(spec.component);
}

/**
 * Validate a JSON string as a ComposeSpec.
 * Returns { valid, error?, tree? }.
 */
export function validateSpec(json: string): ValidateResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(json);
  } catch (e) {
    return {
      valid: false,
      error: `Invalid JSON: ${(e as Error).message}`,
    };
  }

  if (typeof parsed !== "object" || parsed === null) {
    return { valid: false, error: "Spec must be an object" };
  }

  const obj = parsed as Record<string, unknown>;

  if (!obj.component || typeof obj.component !== "object") {
    return {
      valid: false,
      error: 'Spec must have a "component" object at the root',
    };
  }

  const component = obj.component as Record<string, unknown>;

  if (typeof component.type !== "string" || component.type.length === 0) {
    return {
      valid: false,
      error: 'Root component must have a "type" string',
    };
  }

  // Recursively validate children structure
  const childError = validateChildren(component);
  if (childError) {
    return { valid: false, error: childError };
  }

  const tree = specToTree(component as unknown as SpecNode);
  return { valid: true, tree };
}

/**
 * Recursively validate the children field of a node.
 */
function validateChildren(node: Record<string, unknown>): string | null {
  if (node.children === undefined || node.children === null) {
    return null;
  }

  if (typeof node.children === "string") {
    return null;
  }

  if (!Array.isArray(node.children)) {
    return `Children of "${node.type}" must be a string or array`;
  }

  for (let i = 0; i < node.children.length; i++) {
    const child = node.children[i] as Record<string, unknown>;

    if (typeof child !== "object" || child === null) {
      return `Child ${i} of "${node.type}" must be an object`;
    }

    if (typeof child.type !== "string" || child.type.length === 0) {
      return `Child ${i} of "${node.type}" must have a "type" string`;
    }

    const childError = validateChildren(child);
    if (childError) return childError;
  }

  return null;
}
