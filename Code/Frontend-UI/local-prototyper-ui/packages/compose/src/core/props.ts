import type { StateModel, VisibilityCondition } from "./types";
import { getByPath } from "./path";
import { evaluateVisibility } from "./visibility";

// =============================================================================
// Types
// =============================================================================

/**
 * Function signature for `$computed` expressions.
 * Receives a record of resolved argument values and returns a computed result.
 */
export type ComputedFunction = (args: Record<string, unknown>) => unknown;

/**
 * Context required to resolve prop expressions.
 *
 * Carries the global state model, optional repeat-scope variables, and
 * any registered `$computed` functions.
 */
export interface PropResolutionContext {
  /** Global state model (JSON-Pointer-navigable). */
  stateModel: StateModel;
  /** Current repeat item, set inside a repeat scope. */
  repeatItem?: unknown;
  /** Current repeat array index, set inside a repeat scope. */
  repeatIndex?: number;
  /** Absolute state path to the current repeat array item (e.g. "/todos/0"). */
  repeatBasePath?: string;
  /** Named functions available for `$computed` expressions. */
  functions?: Record<string, ComputedFunction>;
}

// =============================================================================
// Expression Type Guards
// =============================================================================

/** Check whether `v` is a `{ $state: string }` read expression. */
export function isStateExpression(v: unknown): v is { $state: string } {
  return (
    typeof v === "object" &&
    v !== null &&
    "$state" in v &&
    typeof (v as Record<string, unknown>).$state === "string"
  );
}

/** Check whether `v` is a `{ $item: string }` repeat-item read expression. */
export function isItemExpression(v: unknown): v is { $item: string } {
  return (
    typeof v === "object" &&
    v !== null &&
    "$item" in v &&
    typeof (v as Record<string, unknown>).$item === "string"
  );
}

/** Check whether `v` is a `{ $index: true }` repeat-index expression. */
export function isIndexExpression(v: unknown): v is { $index: true } {
  return (
    typeof v === "object" &&
    v !== null &&
    "$index" in v &&
    (v as Record<string, unknown>).$index === true
  );
}

/** Check whether `v` is a `{ $bindState: string }` two-way binding expression. */
export function isBindStateExpression(v: unknown): v is { $bindState: string } {
  return (
    typeof v === "object" &&
    v !== null &&
    "$bindState" in v &&
    typeof (v as Record<string, unknown>).$bindState === "string"
  );
}

/** Check whether `v` is a `{ $bindItem: string }` repeat-item binding expression. */
export function isBindItemExpression(v: unknown): v is { $bindItem: string } {
  return (
    typeof v === "object" &&
    v !== null &&
    "$bindItem" in v &&
    typeof (v as Record<string, unknown>).$bindItem === "string"
  );
}

/** Check whether `v` is a `{ $cond, $then, $else? }` conditional expression. */
export function isCondExpression(
  v: unknown,
): v is { $cond: VisibilityCondition; $then: unknown; $else?: unknown } {
  return typeof v === "object" && v !== null && "$cond" in v && "$then" in v;
}

/** Check whether `v` is a `{ $computed: string; args?: ... }` function call expression. */
export function isComputedExpression(
  v: unknown,
): v is { $computed: string; args?: Record<string, unknown> } {
  return (
    typeof v === "object" &&
    v !== null &&
    "$computed" in v &&
    typeof (v as Record<string, unknown>).$computed === "string"
  );
}

/** Check whether `v` is a `{ $template: string }` interpolation expression. */
export function isTemplateExpression(v: unknown): v is { $template: string } {
  return (
    typeof v === "object" &&
    v !== null &&
    "$template" in v &&
    typeof (v as Record<string, unknown>).$template === "string"
  );
}

// =============================================================================
// Warning Deduplication
// =============================================================================

// Capped sets prevent unbounded memory growth in long-lived processes while
// still deduplicating console warnings during normal usage.

const WARNED_CAP = 100;

const warnedComputedFns = new Set<string>();
const warnedTemplatePaths = new Set<string>();
const warnedBindItem = new Set<string>();

/** @internal Test-only helper to reset warning deduplication state. */
export function _resetWarnings(): void {
  warnedComputedFns.clear();
  warnedTemplatePaths.clear();
  warnedBindItem.clear();
}

function warnOnce(set: Set<string>, key: string, message: string): void {
  if (process.env.NODE_ENV === "production") return;
  if (set.has(key)) return;
  if (set.size < WARNED_CAP) {
    set.add(key);
  }
  console.warn(message);
}

// =============================================================================
// Internal Helpers
// =============================================================================

/**
 * Resolve a `$bindItem` field path to an absolute state path using the
 * repeat scope's base path.
 *
 * - `""` resolves to `repeatBasePath` (the whole item).
 * - `"field"` resolves to `repeatBasePath + "/" + field`.
 *
 * Returns `undefined` when no `repeatBasePath` is available.
 */
function resolveBindItemPath(
  itemPath: string,
  ctx: PropResolutionContext,
): string | undefined {
  if (ctx.repeatBasePath == null) {
    warnOnce(
      warnedBindItem,
      itemPath,
      `$bindItem used outside repeat scope: "${itemPath}"`,
    );
    return undefined;
  }
  if (itemPath === "") return ctx.repeatBasePath;
  return ctx.repeatBasePath + "/" + itemPath;
}

/**
 * Read a field from the current repeat item.
 *
 * - `""` returns the entire item.
 * - `"field"` returns `item.field` (supports dot-separated paths via getByPath).
 */
function readFromItem(item: unknown, field: string): unknown {
  if (field === "") return item;
  // Support dot notation by converting to JSON Pointer format
  const pointer = "/" + field.replace(/\./g, "/");
  return getByPath(item as Record<string, unknown>, pointer);
}

// =============================================================================
// Core Resolution
// =============================================================================

/**
 * Resolve a single prop value that may contain dynamic expressions.
 *
 * Handles all 8 expression types plus recursive resolution of plain
 * objects and arrays. Primitives and nullish values pass through unchanged.
 */
export function resolvePropValue(
  value: unknown,
  ctx: PropResolutionContext,
): unknown {
  // Primitives — pass through
  if (value === null || value === undefined) return value;
  if (typeof value === "boolean") return value;
  if (typeof value === "number") return value;
  if (typeof value === "string") return value;

  // Arrays — resolve each element
  if (Array.isArray(value)) {
    let hasChanges = false;
    const resolved = value.map((item) => {
      const resolvedItem = resolvePropValue(item, ctx);
      if (resolvedItem !== item) hasChanges = true;
      return resolvedItem;
    });
    return hasChanges ? resolved : value;
  }

  // Must be an object at this point
  if (typeof value !== "object") return value;

  // --- Expression checks (order matters: most specific first) ---

  // 1. $state — read from global state
  if (isStateExpression(value)) {
    return getByPath(ctx.stateModel, value.$state);
  }

  // 2. $item — read from repeat item
  if (isItemExpression(value)) {
    if (ctx.repeatItem === undefined) return undefined;
    return readFromItem(ctx.repeatItem, value.$item);
  }

  // 3. $index — current repeat index
  if (isIndexExpression(value)) {
    return ctx.repeatIndex ?? 0;
  }

  // 4. $bindState — two-way binding (value resolution identical to $state)
  if (isBindStateExpression(value)) {
    return getByPath(ctx.stateModel, value.$bindState);
  }

  // 5. $bindItem — two-way binding within repeat scope
  if (isBindItemExpression(value)) {
    const resolvedPath = resolveBindItemPath(value.$bindItem, ctx);
    if (resolvedPath === undefined) return undefined;
    return getByPath(ctx.stateModel, resolvedPath);
  }

  // 6. $cond — conditional value selection
  if (isCondExpression(value)) {
    const result = evaluateVisibility(value.$cond, {
      stateModel: ctx.stateModel,
      repeatItem: ctx.repeatItem,
      repeatIndex: ctx.repeatIndex,
    });
    return resolvePropValue(result ? value.$then : value.$else, ctx);
  }

  // 7. $computed — invoke a registered function
  if (isComputedExpression(value)) {
    const fn = ctx.functions?.[value.$computed];
    if (!fn) {
      warnOnce(
        warnedComputedFns,
        value.$computed,
        `Unknown $computed function: "${value.$computed}"`,
      );
      return undefined;
    }
    const resolvedArgs: Record<string, unknown> = {};
    if (value.args) {
      for (const [key, arg] of Object.entries(value.args)) {
        resolvedArgs[key] = resolvePropValue(arg, ctx);
      }
    }
    return fn(resolvedArgs);
  }

  // 8. $template — string interpolation with ${/path} patterns
  if (isTemplateExpression(value)) {
    return value.$template.replace(
      /\$\{([^}]+)\}/g,
      (_match: string, rawPath: string) => {
        let path = rawPath;
        if (!path.startsWith("/")) {
          warnOnce(
            warnedTemplatePaths,
            path,
            `$template path "${path}" should be a JSON Pointer starting with "/". ` +
              `Automatically resolving as "/${path}".`,
          );
          path = "/" + path;
        }
        const resolved = getByPath(ctx.stateModel, path);
        return resolved != null ? String(resolved) : "";
      },
    );
  }

  // Plain object — recursively resolve each value
  let hasChanges = false;
  const resolved: Record<string, unknown> = {};
  for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
    const resolvedVal = resolvePropValue(val, ctx);
    resolved[key] = resolvedVal;
    if (resolvedVal !== val) hasChanges = true;
  }
  return hasChanges ? resolved : value;
}

// =============================================================================
// High-Level Helpers
// =============================================================================

/**
 * Resolve all prop values in an element's props object.
 *
 * Returns a new object with every value run through {@link resolvePropValue}.
 */
export function resolveElementProps(
  props: Record<string, unknown>,
  ctx: PropResolutionContext,
): Record<string, unknown> {
  let hasChanges = false;
  const resolved: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(props)) {
    const resolvedValue = resolvePropValue(value, ctx);
    resolved[key] = resolvedValue;
    if (resolvedValue !== value) hasChanges = true;
  }
  return hasChanges ? resolved : props;
}

/**
 * Scan an element's raw props for `$bindState` / `$bindItem` expressions and
 * return a map of `propName -> statePath`.
 *
 * Called **before** `resolveElementProps` so the component can receive both
 * the resolved value (via props) and the write-back path (via bindings).
 *
 * For `$bindState` the path is the expression value directly.
 * For `$bindItem` the path is resolved using the repeat scope's base path
 * when available; otherwise the raw field name is returned so the caller
 * can resolve it later.
 *
 * @example
 * ```ts
 * const raw = { value: { $bindState: "/form/email" }, label: "Email" }
 * const bindings = resolveBindings(raw)
 * // => { value: "/form/email" }
 * ```
 */
export function resolveBindings(
  props: Record<string, unknown>,
  ctx?: PropResolutionContext,
): Record<string, string> {
  const bindings: Record<string, string> = {};

  for (const [key, value] of Object.entries(props)) {
    if (isBindStateExpression(value)) {
      bindings[key] = value.$bindState;
    } else if (isBindItemExpression(value)) {
      if (ctx) {
        const resolved = resolveBindItemPath(value.$bindItem, ctx);
        if (resolved !== undefined) {
          bindings[key] = resolved;
        }
      } else {
        // Without context, return the raw field name
        bindings[key] = value.$bindItem;
      }
    }
  }

  return bindings;
}

/**
 * Resolve a single action parameter value.
 *
 * Similar to {@link resolvePropValue} but with special path-oriented handling:
 *
 * - `{ $item: "field" }` resolves to the **absolute state path**
 *   (e.g. `"/todos/0/field"`) rather than the field's value. This allows
 *   the path to be passed to `setState` / `pushState` / `removeState`.
 * - `{ $index: true }` returns `ctx.repeatIndex` directly.
 * - All other expressions delegate to {@link resolvePropValue}.
 */
export function resolveActionParam(
  value: unknown,
  ctx: PropResolutionContext,
): unknown {
  // $item in action params yields the absolute state path, not the value
  if (isItemExpression(value)) {
    return resolveBindItemPath(value.$item, ctx);
  }

  // $index yields the repeat index number directly
  if (isIndexExpression(value)) {
    return ctx.repeatIndex;
  }

  // Everything else resolves normally
  return resolvePropValue(value, ctx);
}
