// =============================================================================
// JSONL Streaming Spec Compiler — @prototyperco/compose
// =============================================================================

import type { Spec, JsonPatch, UIElement } from "./types";
import { applyPatches } from "./patch";

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

/** Stateful compiler that ingests JSONL text chunks and builds a Spec. */
export interface StreamCompiler {
  /** Push a text chunk. Returns updated spec if any patches applied, null otherwise. */
  push(chunk: string): Spec | null;
  /** Get current spec, or null if nothing received yet. */
  getSpec(): Spec | null;
  /** Reset the compiler to initial state. */
  reset(): void;
}

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

/** Valid RFC 6902 operation names. */
const VALID_OPS = new Set(["add", "replace", "remove", "move", "copy", "test"]);

/**
 * Parse a single JSONL line into a `JsonPatch`, or `null` if the line
 * is empty, malformed, or missing required fields.
 */
export function parseStreamLine(line: string): JsonPatch | null {
  const trimmed = line.trim();
  if (trimmed === "") return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    return null;
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return null;
  }

  const obj = parsed as Record<string, unknown>;

  if (typeof obj.op !== "string" || !VALID_OPS.has(obj.op)) {
    return null;
  }

  if (typeof obj.path !== "string") {
    return null;
  }

  return obj as unknown as JsonPatch;
}

// -----------------------------------------------------------------------------
// Stream Compiler
// -----------------------------------------------------------------------------

/**
 * Create a stateful JSONL stream compiler.
 *
 * Accepts arbitrary text chunks (which may contain partial lines) and
 * incrementally builds a `Spec` by applying RFC 6902 JSON Patch operations
 * parsed from each complete line.
 *
 * Returns a shallow copy of the spec on each successful update so that
 * React consumers get a new object reference for re-rendering.
 */
export function createStreamCompiler(options?: {
  onMalformedLine?: (line: string) => void;
}): StreamCompiler {
  let spec: Spec | null = null;
  const bufferParts: string[] = [];

  function push(chunk: string): Spec | null {
    bufferParts.push(chunk);
    const combined = bufferParts.join("");
    bufferParts.length = 0;

    const segments = combined.split("\n");

    // The last segment may be an incomplete line — keep it in the buffer
    const remainder = segments.pop() ?? "";
    if (remainder) bufferParts.push(remainder);

    const patches: JsonPatch[] = [];

    for (const segment of segments) {
      const trimmed = segment.trim();
      if (!trimmed) continue;
      const patch = parseStreamLine(trimmed);
      if (patch !== null) {
        patches.push(patch);
      } else {
        options?.onMalformedLine?.(trimmed);
      }
    }

    if (patches.length === 0) {
      return null;
    }

    // Initialise spec on first valid patch
    if (spec === null) {
      spec = { root: "root", elements: {}, state: {} };
    }

    // applyPatches mutates the target in place
    applyPatches(spec as unknown as Record<string, unknown>, patches);

    // Return a shallow copy so React detects a new reference
    return { ...spec };
  }

  function getSpec(): Spec | null {
    return spec;
  }

  function reset(): void {
    spec = null;
    bufferParts.length = 0;
  }

  return { push, getSpec, reset };
}

// -----------------------------------------------------------------------------
// Nested-to-Flat Converter
// -----------------------------------------------------------------------------

/** Shape of a node in the nested tree input format. */
interface NestedNode {
  type: string;
  props?: Record<string, unknown>;
  children?: NestedNode[];
  visible?: UIElement["visible"];
  on?: UIElement["on"];
  repeat?: UIElement["repeat"];
  watch?: UIElement["watch"];
}

/** Shape of the nested tree input accepted by `nestedToFlat`. */
interface NestedTree {
  state?: Record<string, unknown>;
  root: NestedNode;
}

/**
 * Convert a nested element tree into the flat `Spec` format used by stream-ui.
 *
 * Input example:
 * ```json
 * {
 *   "state": { "name": "World" },
 *   "root": {
 *     "type": "card",
 *     "props": { "title": "Hello" },
 *     "children": [
 *       { "type": "text", "props": { "content": "Hi" } },
 *       { "type": "button", "props": { "label": "Click" } }
 *     ]
 *   }
 * }
 * ```
 *
 * Output: flat `Spec` with auto-generated keys (`el-0`, `el-1`, ...).
 */
export function nestedToFlat(tree: Record<string, unknown>): Spec {
  const input = tree as unknown as NestedTree;
  const state: Record<string, unknown> =
    (input.state as Record<string, unknown>) ?? {};
  const elements: Record<string, UIElement> = {};
  let counter = 0;

  function processNode(node: NestedNode): string {
    const key = `el-${counter++}`;

    let childKeys: string[] | undefined;
    if (node.children && node.children.length > 0) {
      childKeys = node.children.map((child) => processNode(child));
    }

    const element: UIElement = {
      type: node.type,
      props: node.props ?? {},
    };

    if (childKeys !== undefined) {
      element.children = childKeys;
    }

    if (node.visible !== undefined) {
      element.visible = node.visible;
    }

    if (node.on !== undefined) {
      element.on = node.on;
    }

    if (node.repeat !== undefined) {
      element.repeat = node.repeat;
    }

    if (node.watch !== undefined) {
      element.watch = node.watch;
    }

    elements[key] = element;
    return key;
  }

  const rootKey = processNode(input.root);

  return { root: rootKey, elements, state };
}
