// =============================================================================
// Visibility — @prototyperco/compose
// Conditional rendering evaluation system
// =============================================================================

import type {
  VisibilityCondition,
  StateCondition,
  ItemCondition,
  IndexCondition,
  AndCondition,
  OrCondition,
  SingleCondition,
  ComparisonValue,
  StateModel,
} from "./types";
import { getByPath } from "./path";

// -----------------------------------------------------------------------------
// Context
// -----------------------------------------------------------------------------

/** Runtime context for evaluating visibility conditions. */
export interface VisibilityContext {
  /** The global state model. */
  stateModel: Record<string, unknown>;
  /** The current repeat item (when inside a repeat scope). */
  repeatItem?: unknown;
  /** The current repeat index (when inside a repeat scope). */
  repeatIndex?: number;
}

// -----------------------------------------------------------------------------
// Type guards
// -----------------------------------------------------------------------------

/** Check if a condition references global state (`$state` key). */
export function isStateCondition(c: SingleCondition): c is StateCondition {
  return "$state" in c;
}

/** Check if a condition references the current repeat item (`$item` key). */
export function isItemCondition(c: SingleCondition): c is ItemCondition {
  return "$item" in c;
}

/** Check if a condition references the current repeat index (`$index` key). */
export function isIndexCondition(c: SingleCondition): c is IndexCondition {
  return "$index" in c;
}

/** Check if a compound condition is an explicit AND (`$and` key). */
export function isAndCondition(c: VisibilityCondition): c is AndCondition {
  return (
    typeof c === "object" && c !== null && !Array.isArray(c) && "$and" in c
  );
}

/** Check if a compound condition is an explicit OR (`$or` key). */
export function isOrCondition(c: VisibilityCondition): c is OrCondition {
  return typeof c === "object" && c !== null && !Array.isArray(c) && "$or" in c;
}

/** Check if a condition is a single condition (not compound and not an array). */
export function isSingleCondition(
  c: VisibilityCondition,
): c is SingleCondition {
  return (
    typeof c === "object" &&
    c !== null &&
    !Array.isArray(c) &&
    !("$and" in c) &&
    !("$or" in c)
  );
}

// -----------------------------------------------------------------------------
// Core evaluation
// -----------------------------------------------------------------------------

/**
 * Evaluate a visibility condition against the given context.
 *
 * Supports:
 * - Boolean literals (`true`/`false`) — returned directly
 * - Arrays — implicit AND: every condition must be true
 * - `{ $and: [...] }` — explicit AND: every sub-condition must be true
 * - `{ $or: [...] }` — explicit OR: at least one sub-condition must be true
 * - Single conditions — evaluated via `evaluateCondition`
 */
export function evaluateVisibility(
  condition: VisibilityCondition,
  ctx: VisibilityContext,
): boolean {
  // Boolean literal — pass through
  if (typeof condition === "boolean") {
    return condition;
  }

  // Array — implicit AND
  if (Array.isArray(condition)) {
    return condition.every((sub) => evaluateVisibility(sub, ctx));
  }

  // Explicit $and
  if (isAndCondition(condition)) {
    return condition.$and.every((sub) => evaluateVisibility(sub, ctx));
  }

  // Explicit $or
  if (isOrCondition(condition)) {
    return condition.$or.some((sub) => evaluateVisibility(sub, ctx));
  }

  // Single condition
  return evaluateCondition(condition, ctx);
}

/**
 * Evaluate a single condition by resolving the source value and applying
 * the comparison operator.
 *
 * Source resolution order:
 * 1. `$state` — read from `ctx.stateModel` via JSON Pointer path
 * 2. `$item` — read a field from `ctx.repeatItem` (empty string = whole item)
 * 3. `$index` — use `ctx.repeatIndex` (defaults to 0)
 *
 * Comparison operators (first match wins):
 * - `eq` — strict equality
 * - `neq` — strict inequality
 * - `gt` / `gte` / `lt` / `lte` — numeric comparison
 * - No operator — truthiness check
 *
 * The `not` flag inverts the final result.
 */
export function evaluateCondition(
  condition: SingleCondition,
  ctx: VisibilityContext,
): boolean {
  // Resolve the source value
  const value = resolveConditionValue(condition, ctx);

  // Apply comparison operator
  let result = applyOperator(condition, value, ctx.stateModel);

  // Apply `not` flag
  if (condition.not === true) {
    result = !result;
  }

  return result;
}

// -----------------------------------------------------------------------------
// Internal helpers
// -----------------------------------------------------------------------------

/**
 * Resolve the source value for a single condition based on its type.
 */
function resolveConditionValue(
  condition: SingleCondition,
  ctx: VisibilityContext,
): unknown {
  if (isStateCondition(condition)) {
    return getByPath(ctx.stateModel, condition.$state);
  }

  if (isItemCondition(condition)) {
    const field = condition.$item;
    if (field === "") {
      return ctx.repeatItem;
    }
    if (
      ctx.repeatItem !== null &&
      ctx.repeatItem !== undefined &&
      typeof ctx.repeatItem === "object"
    ) {
      // Support dot notation by converting to JSON Pointer format (consistent with props.ts readFromItem)
      const pointer = "/" + field.replace(/\./g, "/");
      return getByPath(ctx.repeatItem as Record<string, unknown>, pointer);
    }
    return undefined;
  }

  if (isIndexCondition(condition)) {
    return ctx.repeatIndex ?? 0;
  }

  return undefined;
}

/**
 * Resolve a `ComparisonValue` to a number.
 * If the value is a literal number, return it directly.
 * If it is a `{ $state }` reference, look up the path in the state model
 * and return the result as a number. Returns `NaN` for non-numeric values.
 */
function resolveComparisonValue(
  val: ComparisonValue,
  stateModel: StateModel,
): number {
  if (typeof val === "number") {
    return val;
  }
  // { $state: string } reference
  const resolved = getByPath(stateModel, val.$state);
  return typeof resolved === "number" ? resolved : NaN;
}

/**
 * Apply the first matching comparison operator to a resolved value.
 * If no operator is specified, returns the truthiness of the value.
 */
function applyOperator(
  condition: SingleCondition,
  value: unknown,
  stateModel: StateModel,
): boolean {
  if ("eq" in condition) {
    return value === condition.eq;
  }

  if ("neq" in condition) {
    return value !== condition.neq;
  }

  if ("gt" in condition) {
    const threshold = resolveComparisonValue(
      condition.gt as ComparisonValue,
      stateModel,
    );
    return Number(value) > threshold;
  }

  if ("gte" in condition) {
    const threshold = resolveComparisonValue(
      condition.gte as ComparisonValue,
      stateModel,
    );
    return Number(value) >= threshold;
  }

  if ("lt" in condition) {
    const threshold = resolveComparisonValue(
      condition.lt as ComparisonValue,
      stateModel,
    );
    return Number(value) < threshold;
  }

  if ("lte" in condition) {
    const threshold = resolveComparisonValue(
      condition.lte as ComparisonValue,
      stateModel,
    );
    return Number(value) <= threshold;
  }

  // No operator — truthiness check
  return Boolean(value);
}

// -----------------------------------------------------------------------------
// Convenience builder
// -----------------------------------------------------------------------------

/**
 * Convenience helpers for building visibility conditions programmatically.
 *
 * @example
 * ```ts
 * import { visibility } from '@prototyperco/compose/core'
 *
 * // Simple truthiness
 * visibility.when('/user/isLoggedIn')
 *
 * // Equality check
 * visibility.eq('/user/role', 'admin')
 *
 * // Compound conditions
 * visibility.and(
 *   visibility.when('/user/isLoggedIn'),
 *   visibility.eq('/user/role', 'admin'),
 * )
 *
 * // Negation
 * visibility.unless('/ui/isLoading')
 * ```
 */
export const visibility = {
  /** Always visible. */
  always: true as const,

  /** Never visible. */
  never: false as const,

  /** Visible when the state at `path` is truthy. */
  when: (path: string): StateCondition => ({ $state: path }),

  /** Visible when the state at `path` is falsy. */
  unless: (path: string): StateCondition => ({ $state: path, not: true }),

  /** Visible when the state at `path` equals `value`. */
  eq: (path: string, value: unknown): StateCondition => ({
    $state: path,
    eq: value,
  }),

  /** Visible when the state at `path` does not equal `value`. */
  neq: (path: string, value: unknown): StateCondition => ({
    $state: path,
    neq: value,
  }),

  /** Visible when the state at `path` is greater than `value`. */
  gt: (path: string, value: ComparisonValue): StateCondition => ({
    $state: path,
    gt: value,
  }),

  /** Visible when the state at `path` is greater than or equal to `value`. */
  gte: (path: string, value: ComparisonValue): StateCondition => ({
    $state: path,
    gte: value,
  }),

  /** Visible when the state at `path` is less than `value`. */
  lt: (path: string, value: ComparisonValue): StateCondition => ({
    $state: path,
    lt: value,
  }),

  /** Visible when the state at `path` is less than or equal to `value`. */
  lte: (path: string, value: ComparisonValue): StateCondition => ({
    $state: path,
    lte: value,
  }),

  /** All conditions must be true. */
  and: (...conditions: VisibilityCondition[]): AndCondition => ({
    $and: conditions,
  }),

  /** At least one condition must be true. */
  or: (...conditions: VisibilityCondition[]): OrCondition => ({
    $or: conditions,
  }),

  /** Item-based conditions (for use inside repeat). */
  item: {
    when: (field: string): ItemCondition => ({ $item: field }),
    unless: (field: string): ItemCondition => ({ $item: field, not: true }),
    eq: (field: string, value: unknown): ItemCondition => ({
      $item: field,
      eq: value,
    }),
    neq: (field: string, value: unknown): ItemCondition => ({
      $item: field,
      neq: value,
    }),
    gt: (field: string, value: ComparisonValue): ItemCondition => ({
      $item: field,
      gt: value,
    }),
    gte: (field: string, value: ComparisonValue): ItemCondition => ({
      $item: field,
      gte: value,
    }),
    lt: (field: string, value: ComparisonValue): ItemCondition => ({
      $item: field,
      lt: value,
    }),
    lte: (field: string, value: ComparisonValue): ItemCondition => ({
      $item: field,
      lte: value,
    }),
  },

  /** Index-based conditions (for use inside repeat). */
  index: {
    eq: (value: number): IndexCondition => ({
      $index: true as const,
      eq: value,
    }),
    neq: (value: number): IndexCondition => ({
      $index: true as const,
      neq: value,
    }),
    gt: (value: number): IndexCondition => ({
      $index: true as const,
      gt: value,
    }),
    gte: (value: number): IndexCondition => ({
      $index: true as const,
      gte: value,
    }),
    lt: (value: number): IndexCondition => ({
      $index: true as const,
      lt: value,
    }),
    lte: (value: number): IndexCondition => ({
      $index: true as const,
      lte: value,
    }),
  },
};
