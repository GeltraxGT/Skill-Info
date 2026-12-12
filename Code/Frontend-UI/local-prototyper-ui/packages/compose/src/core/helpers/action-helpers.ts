import type {
  ActionBinding,
  ActionConfirm,
  ActionOnSuccess,
  ActionOnError,
} from "../types";

/**
 * Convenience constructors for building ActionBinding objects.
 */
export const actionBinding = {
  /** Simple action with optional params. */
  simple(action: string, params?: Record<string, unknown>): ActionBinding {
    return params ? { action, params } : { action };
  },

  /**
   * Action with destructive confirmation dialog.
   * @param action - The action name to execute.
   * @param confirm - Confirmation dialog options (variant is auto-set to "destructive").
   * @param params - Optional action parameters.
   * @returns An ActionBinding with destructive confirmation.
   * @example
   * ```ts
   * actionBinding.destructive("deleteItem", { title: "Delete?" }, { id: "123" })
   * ```
   */
  destructive(
    action: string,
    confirm: Omit<ActionConfirm, "variant">,
    params?: Record<string, unknown>,
  ): ActionBinding {
    return {
      action,
      confirm: { ...confirm, variant: "destructive" },
      ...(params ? { params } : {}),
    };
  },

  /** Action with confirmation dialog. */
  withConfirm(
    action: string,
    confirm: ActionConfirm,
    params?: Record<string, unknown>,
  ): ActionBinding {
    return { action, confirm, ...(params ? { params } : {}) };
  },

  /** Action with success handler. */
  withSuccess(
    action: string,
    onSuccess: ActionOnSuccess,
    params?: Record<string, unknown>,
  ): ActionBinding {
    return { action, onSuccess, ...(params ? { params } : {}) };
  },

  /** Action with error handler. */
  withError(
    action: string,
    onError: ActionOnError,
    params?: Record<string, unknown>,
  ): ActionBinding {
    return { action, onError, ...(params ? { params } : {}) };
  },

  // Built-in action shorthands

  /** Set a state value at a path. */
  setState(path: string, value: unknown): ActionBinding {
    return { action: "setState", params: { path, value } };
  },

  /** Append a value to a state array. */
  pushState(path: string, value: unknown): ActionBinding {
    return { action: "pushState", params: { path, value } };
  },

  /** Remove an element from a state array by index. */
  removeState(path: string, index: unknown): ActionBinding {
    return { action: "removeState", params: { path, index } };
  },

  /** Toggle a boolean at a state path. */
  toggleState(path: string): ActionBinding {
    return { action: "toggleState", params: { path } };
  },

  /** Navigate to a URL. */
  navigate(url: string): ActionBinding {
    return { action: "navigate", params: { url } };
  },
};
