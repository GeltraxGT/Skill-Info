// =============================================================================
// Action Binding, Resolution & Execution — @prototyperco/compose
// =============================================================================

import type {
  ActionBinding,
  ActionConfirm,
  ActionOnSuccess,
  ActionOnError,
  StateModel,
} from "./types";
import { getByPath } from "./path";

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

/**
 * Execution context passed to every action handler, providing
 * controlled access to state reads/writes and optional navigation.
 */
export interface ActionExecutionContext {
  /** Read a value from state by JSON Pointer path. */
  getState: (path: string) => unknown;
  /** Write a value to state by JSON Pointer path. */
  setState: (path: string, value: unknown) => void;
  /** Navigate to a URL (optional — provided by the host application). */
  navigate?: (url: string) => void;
}

/**
 * A function that handles a named action.
 *
 * Receives the resolved params and an execution context.
 * May be async — the engine always `await`s the return value.
 */
export type ActionHandler<TParams = Record<string, unknown>> = (
  params: TParams,
  ctx: ActionExecutionContext,
) => Promise<void> | void;

/**
 * An action binding with all dynamic parameter values fully resolved
 * against the current state model. Ready for execution.
 */
export interface ResolvedAction {
  /** The action name (matches a key in the handler registry). */
  action: string;
  /** Resolved (concrete) parameter values. */
  params: Record<string, unknown>;
  /** Optional confirmation dialog spec (message already interpolated). */
  confirm?: ActionConfirm;
  /** Follow-up action invoked after successful execution. */
  onSuccess?: ActionOnSuccess;
  /** Follow-up action invoked if execution throws. */
  onError?: ActionOnError;
}

// -----------------------------------------------------------------------------
// String interpolation
// -----------------------------------------------------------------------------

/** Pattern matching `${/json/pointer/path}` references inside a template. */
const INTERPOLATION_RE = /\$\{(\/[^}]*)\}/g;

/**
 * Replace all `${/path}` references in `template` with the corresponding
 * values from `stateModel`. Non-string values are coerced via `String()`.
 * Missing paths resolve to an empty string.
 *
 * ```ts
 * interpolateString("Hello ${/user/name}!", { user: { name: "Alice" } })
 * // => "Hello Alice!"
 * ```
 */
export function interpolateString(
  template: string,
  stateModel: StateModel,
): string {
  return template.replace(INTERPOLATION_RE, (_, path: string) => {
    const value = getByPath(stateModel, path);
    return value == null ? "" : String(value);
  });
}

// -----------------------------------------------------------------------------
// Param resolution helpers
// -----------------------------------------------------------------------------

/**
 * Check whether a value is a `{ $state: "/path" }` expression.
 */
function isStateExpression(value: unknown): value is { $state: string } {
  return (
    value !== null &&
    typeof value === "object" &&
    "$state" in value &&
    typeof (value as Record<string, unknown>).$state === "string"
  );
}

/**
 * Resolve a single parameter value against the state model.
 *
 * - Strings containing `${/...}` patterns are interpolated.
 * - Objects with `{ $state: "/path" }` are replaced with the state value.
 * - All other values pass through untouched.
 */
function resolveParamValue(value: unknown, stateModel: StateModel): unknown {
  if (typeof value === "string") {
    // Reset lastIndex before test() since the regex has the global flag
    INTERPOLATION_RE.lastIndex = 0;
    if (INTERPOLATION_RE.test(value)) {
      INTERPOLATION_RE.lastIndex = 0;
      return interpolateString(value, stateModel);
    }
  }

  if (isStateExpression(value)) {
    return getByPath(stateModel, value.$state);
  }

  return value;
}

// -----------------------------------------------------------------------------
// Action resolution
// -----------------------------------------------------------------------------

/**
 * Resolve an `ActionBinding` into a `ResolvedAction` by evaluating all
 * dynamic parameter values and interpolating confirmation strings against
 * the current state model.
 *
 * The returned `ResolvedAction` contains only concrete values and is
 * safe to pass directly to `executeAction`.
 */
export function resolveAction(
  binding: ActionBinding,
  stateModel: StateModel,
): ResolvedAction {
  // Resolve dynamic params
  const resolvedParams: Record<string, unknown> = {};

  if (binding.params) {
    for (const [key, value] of Object.entries(binding.params)) {
      resolvedParams[key] = resolveParamValue(value, stateModel);
    }
  }

  // Interpolate confirmation dialog strings
  let confirm: ActionConfirm | undefined;
  if (binding.confirm) {
    confirm = {
      ...binding.confirm,
      title: interpolateString(binding.confirm.title, stateModel),
      message: binding.confirm.message
        ? interpolateString(binding.confirm.message, stateModel)
        : undefined,
    };
  }

  return {
    action: binding.action,
    params: resolvedParams,
    confirm,
    onSuccess: binding.onSuccess,
    onError: binding.onError,
  };
}

// -----------------------------------------------------------------------------
// Action execution
// -----------------------------------------------------------------------------

/**
 * Execute a resolved action using the provided handler registry.
 *
 * 1. Looks up the handler by `resolved.action` in `handlers`.
 * 2. Calls the handler with resolved params and context.
 * 3. On success: if `onSuccess` is defined and its action exists in the
 *    registry, executes the follow-up action.
 * 4. On error: if `onError` is defined and its action exists, executes
 *    the error handler. Otherwise the error is re-thrown.
 *
 * **Note:** Confirmation dialogs (`resolved.confirm`) are the
 * responsibility of the UI layer — this function always proceeds.
 */
export async function executeAction(
  resolved: ResolvedAction,
  handlers: Record<string, ActionHandler>,
  ctx: ActionExecutionContext,
): Promise<void> {
  const handler = handlers[resolved.action];
  if (!handler) {
    throw new Error(
      `[stream-ui] No handler registered for action "${resolved.action}"`,
    );
  }

  try {
    await handler(resolved.params, ctx);

    // Handle the success follow-up
    if (resolved.onSuccess) {
      if ("navigate" in resolved.onSuccess) {
        if (ctx.navigate) {
          ctx.navigate(resolved.onSuccess.navigate);
        }
      } else if ("set" in resolved.onSuccess) {
        for (const [path, value] of Object.entries(resolved.onSuccess.set)) {
          ctx.setState(path, value);
        }
      } else if ("action" in resolved.onSuccess) {
        const successHandler = handlers[resolved.onSuccess.action];
        if (successHandler) {
          await successHandler(resolved.onSuccess.params ?? {}, ctx);
        }
      }
    }
  } catch (error) {
    // Handle the error follow-up (or re-throw)
    if (resolved.onError) {
      if ("set" in resolved.onError) {
        const errMsg = error instanceof Error ? error.message : String(error);
        for (const [path, value] of Object.entries(resolved.onError.set)) {
          const resolved_value =
            typeof value === "string"
              ? value.replace("$error.message", errMsg)
              : value;
          ctx.setState(path, resolved_value);
        }
      } else if ("action" in resolved.onError) {
        const errorHandler = handlers[resolved.onError.action];
        if (errorHandler) {
          const errorParams: Record<string, unknown> = {
            ...(resolved.onError.params ?? {}),
            error: error instanceof Error ? error.message : String(error),
          };
          await errorHandler(errorParams, ctx);
        }
      }
    } else {
      throw error;
    }
  }
}

// -----------------------------------------------------------------------------
// Built-in action handlers
// -----------------------------------------------------------------------------

/**
 * Default action handlers available out of the box.
 *
 * These cover the most common state mutations so that simple UIs can be
 * fully described without any custom handler code.
 *
 * | Action | Description |
 * |---|---|
 * | `setState` | Set a value at a state path |
 * | `pushState` | Append a value to an array at a state path |
 * | `removeState` | Remove an element from an array by index |
 * | `toggleState` | Toggle a boolean at a state path |
 * | `navigate` | Navigate to a URL via `ctx.navigate` |
 */
export const builtInActions: Record<string, ActionHandler> = {
  setState: (params, ctx) => {
    const { path, value } = params as {
      path: string;
      value: unknown;
    };
    if (typeof path !== "string") {
      throw new Error(
        `[stream-ui] setState: "path" param must be a string, got ${typeof path}. ` +
          `Did you use "statePath" instead of "path"?`,
      );
    }
    ctx.setState(path, value);
  },

  pushState: (params, ctx) => {
    const { path, value } = params as {
      path: string;
      value: unknown;
    };
    if (typeof path !== "string") {
      throw new Error(
        `[stream-ui] pushState: "path" param must be a string, got ${typeof path}.`,
      );
    }
    const current = ctx.getState(path);
    const arr = Array.isArray(current) ? [...current, value] : [value];
    ctx.setState(path, arr);
  },

  removeState: (params, ctx) => {
    const { path, index } = params as {
      path: string;
      index: number;
    };
    if (typeof path !== "string") {
      throw new Error(
        `[stream-ui] removeState: "path" param must be a string, got ${typeof path}.`,
      );
    }
    const current = ctx.getState(path);
    if (Array.isArray(current)) {
      const next = [...current];
      next.splice(index, 1);
      ctx.setState(path, next);
    }
  },

  toggleState: (params, ctx) => {
    const { path } = params as { path: string };
    if (typeof path !== "string") {
      throw new Error(
        `[stream-ui] toggleState: "path" param must be a string, got ${typeof path}.`,
      );
    }
    const current = ctx.getState(path);
    ctx.setState(path, !current);
  },

  navigate: (params, ctx) => {
    const { url } = params as { url: string };
    if (ctx.navigate) {
      ctx.navigate(url);
    }
  },
};
