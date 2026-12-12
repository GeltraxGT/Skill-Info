// =============================================================================
// Core Types — @prototyperco/compose
// =============================================================================

// -----------------------------------------------------------------------------
// Expression types — dynamic values resolved at render time
// -----------------------------------------------------------------------------

/** Read a value from global state by JSON Pointer path. */
export interface StateExpression {
  $state: string;
}

/** Read a field from the current repeat item. Use `""` for the whole item. */
export interface ItemExpression {
  $item: string;
}

/** Resolve to the current repeat index (zero-based). */
export interface IndexExpression {
  $index: true;
}

/** Two-way binding to a global state path. */
export interface BindStateExpression {
  $bindState: string;
}

/** Two-way binding to a field on the current repeat item. */
export interface BindItemExpression {
  $bindItem: string;
}

/** Conditional value — evaluates `$cond` and returns `$then` or `$else`. */
export interface CondExpression {
  $cond: VisibilityCondition;
  $then: unknown;
  $else?: unknown;
}

/** Call a registered computed function by name with optional args. */
export interface ComputedExpression {
  $computed: string;
  args?: Record<string, unknown>;
}

/** String interpolation — `${/path}` references are resolved from state. */
export interface TemplateExpression {
  $template: string;
}

/** Union of all expression types. */
export type Expression =
  | StateExpression
  | ItemExpression
  | IndexExpression
  | BindStateExpression
  | BindItemExpression
  | CondExpression
  | ComputedExpression
  | TemplateExpression;

/**
 * A value that can be either a literal `T` or a dynamic expression
 * resolved at render time.
 */
export type DynamicValue<T> = T | Expression;

/** Dynamic string — literal or expression. */
export type DynamicString = DynamicValue<string>;

/** Dynamic number — literal or expression. */
export type DynamicNumber = DynamicValue<number>;

/** Dynamic boolean — literal or expression. */
export type DynamicBoolean = DynamicValue<boolean>;

// -----------------------------------------------------------------------------
// Visibility conditions
// -----------------------------------------------------------------------------

/** A numeric comparison value — either a literal number or a dynamic state reference. */
export type ComparisonValue = number | { $state: string };

/** Shared comparison operators for visibility conditions. */
interface ComparisonOperators {
  eq?: unknown;
  neq?: unknown;
  gt?: ComparisonValue;
  gte?: ComparisonValue;
  lt?: ComparisonValue;
  lte?: ComparisonValue;
  not?: boolean;
}

/** A condition resolved from global state. */
export type StateCondition = { $state: string } & ComparisonOperators;

/** A condition resolved from the current repeat item field. */
export type ItemCondition = { $item: string } & ComparisonOperators;

/** A condition resolved from the current repeat index. */
export type IndexCondition = { $index: true } & ComparisonOperators;

/** A single visibility condition (state, item, or index). */
export type SingleCondition = StateCondition | ItemCondition | IndexCondition;

/** Explicit AND — all child conditions must be true. */
export interface AndCondition {
  $and: VisibilityCondition[];
}

/** Explicit OR — at least one child condition must be true. */
export interface OrCondition {
  $or: VisibilityCondition[];
}

/**
 * Visibility condition types:
 * - `boolean` — always/never visible
 * - `SingleCondition` — single condition
 * - `SingleCondition[]` — implicit AND (all must be true)
 * - `AndCondition` — explicit AND
 * - `OrCondition` — explicit OR
 */
export type VisibilityCondition =
  | boolean
  | SingleCondition
  | SingleCondition[]
  | AndCondition
  | OrCondition;

// -----------------------------------------------------------------------------
// Repeat binding
// -----------------------------------------------------------------------------

/** Bind an element to repeat over items in a state array. */
export interface RepeatBinding {
  /** JSON Pointer path to a state array. */
  source: string;
  /** Field on each item to use as the React key. */
  itemKey?: string;
}

// -----------------------------------------------------------------------------
// Action binding
// -----------------------------------------------------------------------------

/** Confirmation dialog shown before executing an action. */
export interface ActionConfirm {
  title: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  /** Visual style of the confirmation dialog. */
  variant?: "default" | "destructive";
}

/** Follow-up action to run on success. */
export type ActionOnSuccess =
  | { navigate: string }
  | { set: Record<string, unknown> }
  | { action: string; params?: Record<string, DynamicValue<unknown>> };

/** Follow-up action to run on error. */
export type ActionOnError =
  | { set: Record<string, unknown> }
  | { action: string; params?: Record<string, DynamicValue<unknown>> };

/** Maps an event to an action handler with optional confirmation and chaining. */
export interface ActionBinding {
  action: string;
  params?: Record<string, unknown>;
  confirm?: ActionConfirm;
  onSuccess?: ActionOnSuccess;
  onError?: ActionOnError;
  /** If true, call `event.preventDefault()` before executing the action. */
  preventDefault?: boolean;
}

// -----------------------------------------------------------------------------
// UIElement & Spec
// -----------------------------------------------------------------------------

/** A single UI element in the flat spec format. */
export interface UIElement {
  /** Component type from the catalog. */
  type: string;
  /** Component props (may contain dynamic expressions). */
  props: Record<string, unknown>;
  /** Child element keys (flat structure). */
  children?: string[];
  /** Visibility condition — controls conditional rendering. */
  visible?: VisibilityCondition;
  /** Event bindings — maps event names to action binding(s). */
  on?: Record<string, ActionBinding | ActionBinding[]>;
  /** Repeat over items in a state array. */
  repeat?: RepeatBinding;
  /** State paths to watch — maps each path to action binding(s) fired on change. */
  watch?: Record<string, ActionBinding | ActionBinding[]>;
}

/** A UIElement enriched with its own key and optional parent key. */
export interface FlatElement extends UIElement {
  /** The element's own key in the spec elements map. */
  key: string;
  /** Key of the parent element, or null/undefined for the root. */
  parentKey?: string | null;
}

/**
 * Flat UI spec — the canonical format for stream-ui rendering.
 * LLMs generate this format directly or via streaming patches.
 */
export interface Spec {
  /** Root element key. */
  root: string;
  /** Flat map of elements by key. */
  elements: Record<string, UIElement>;
  /** Optional initial state model. */
  state?: Record<string, unknown>;
}

// -----------------------------------------------------------------------------
// State
// -----------------------------------------------------------------------------

/** The state model — a plain object keyed by JSON Pointer paths. */
export type StateModel = Record<string, unknown>;

/**
 * An abstract store that owns state and notifies subscribers on change.
 * Consumers can supply their own implementation or use the built-in
 * `createStateStore` for a simple in-memory store.
 */
export interface StateStore {
  /** Read a value by JSON Pointer path. */
  get(path: string): unknown;
  /** Write a value by JSON Pointer path and notify subscribers. */
  set(path: string, value: unknown): void;
  /** Write multiple values at once with a single notification. */
  update(updates: Record<string, unknown>): void;
  /** Update state without notifying subscribers. Returns true if changed. */
  updateSilent(updates: Record<string, unknown>): boolean;
  /** Notify all subscribers of state changes. */
  notify(): void;
  /** Return the full state object. */
  getSnapshot(): StateModel;
  /** Register a listener called on every state change. Returns unsubscribe. */
  subscribe(listener: () => void): () => void;
}

// -----------------------------------------------------------------------------
// JSON Patch (RFC 6902)
// -----------------------------------------------------------------------------

/** A single RFC 6902 JSON Patch operation. */
export interface JsonPatch {
  op: "add" | "replace" | "remove" | "move" | "copy" | "test";
  path: string;
  /** Required for add, replace, test. */
  value?: unknown;
  /** Required for move, copy (source location). */
  from?: string;
}

// -----------------------------------------------------------------------------
// Validation
// -----------------------------------------------------------------------------

/** A single validation check with a named validator and message. */
export interface ValidationCheck {
  /** Name of the validator function (built-in or custom). */
  validator: string;
  /** Error message to display on failure. */
  message: string;
  /** Arguments passed to the validator function. Values may be dynamic (e.g. `{ $state }` refs). */
  args?: Record<string, DynamicValue<unknown>>;
  /** Condition that must be true for this check to run. */
  enabled?: VisibilityCondition;
}

/** Validation configuration for a field element. */
export interface ValidationConfig {
  /** Array of validation checks to run. */
  checks: ValidationCheck[];
  /** When to run validation. Defaults to `"change"`. */
  validateOn?: "change" | "blur" | "submit";
}
