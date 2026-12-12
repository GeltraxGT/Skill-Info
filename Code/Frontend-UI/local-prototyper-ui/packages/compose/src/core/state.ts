import type { StateStore, StateModel } from "./types";
import { parseJsonPointer, getByPath } from "./path";

/**
 * Flatten a nested object into a flat map keyed by JSON Pointer paths.
 *
 * Only leaf values (primitives and null) are included in the result.
 * Arrays use numeric indices as path segments (`/items/0`).
 *
 * @param obj       - The object to flatten.
 * @param prefix    - Path prefix prepended to every key (default `""`).
 * @param maxDepth  - Maximum recursion depth to prevent infinite loops (default `20`).
 */
export function flattenToPointers(
  obj: Record<string, unknown>,
  prefix: string = "",
  maxDepth: number = 20,
): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  const seen = new WeakSet<object>();

  function walk(value: unknown, path: string, depth: number): void {
    if (depth > maxDepth) {
      if (process.env.NODE_ENV !== "production") {
        console.warn(
          `[stream-ui] flattenToPointers: max depth ${maxDepth} exceeded at "${path}"`,
        );
      }
      return;
    }

    if (Array.isArray(value)) {
      if (seen.has(value)) return;
      seen.add(value);
      for (let i = 0; i < value.length; i++) {
        walk(value[i], `${path}/${i}`, depth + 1);
      }
    } else if (value !== null && typeof value === "object") {
      if (seen.has(value as object)) return;
      seen.add(value as object);
      for (const [key, child] of Object.entries(
        value as Record<string, unknown>,
      )) {
        walk(child, `${path}/${key}`, depth + 1);
      }
    } else {
      // Leaf value (primitive or null)
      result[path] = value;
    }
  }

  walk(obj, prefix, 0);
  return result;
}

/**
 * Immutably set a value at a JSON Pointer path using structural sharing.
 *
 * Only objects and arrays along the mutation path are shallow-cloned;
 * all other branches retain their original references.
 *
 * - If the value at the target path is already `===` to the new value,
 *   the original root is returned unchanged.
 * - An empty path replaces the entire root.
 * - Numeric segments are treated as array indices when the parent is an array.
 * - The special segment `"-"` appends to an array (per RFC 6901).
 */
export function immutableSetByPath(
  root: Record<string, unknown>,
  path: string,
  value: unknown,
): Record<string, unknown> {
  const segments = parseJsonPointer(path);

  // Empty path → replace the entire root
  if (segments.length === 0) {
    return value as Record<string, unknown>;
  }

  // Fast bail-out when the existing value is identical
  if (getByPath(root, path) === value) {
    return root;
  }

  // Shallow-clone the root to begin structural sharing
  const result: Record<string, unknown> = { ...root };
  let cursor: Record<string, unknown> = result;

  // Walk to the parent of the target, cloning each level
  for (let i = 0; i < segments.length - 1; i++) {
    const segment = segments[i]!;
    const child = cursor[segment];

    if (Array.isArray(child)) {
      cursor[segment] = [...child];
    } else if (child !== null && typeof child === "object") {
      cursor[segment] = { ...(child as Record<string, unknown>) };
    } else {
      // Auto-create intermediate containers based on next segment type
      const next = segments[i + 1];
      cursor[segment] = next !== undefined && /^\d+$/.test(next) ? [] : {};
    }

    cursor = cursor[segment] as Record<string, unknown>;
  }

  // Write the value at the final segment
  const lastSegment = segments[segments.length - 1]!;

  if (Array.isArray(cursor)) {
    const arr = cursor as unknown as unknown[];
    if (lastSegment === "-") {
      arr.push(value);
    } else {
      arr[parseInt(lastSegment, 10)] = value;
    }
  } else {
    cursor[lastSegment] = value;
  }

  return result;
}

/**
 * Create a reactive, framework-agnostic state store.
 *
 * The store holds an immutable state snapshot and notifies subscribers
 * whenever the root reference changes. It is designed for use with
 * React's `useSyncExternalStore` but has no React dependency itself.
 *
 * - `set()` is a no-op when the value at the path hasn't changed.
 * - `update()` batches multiple path writes into a single notification.
 * - `subscribe()` returns an unsubscribe function for cleanup.
 */
export function createStateStore(initialState: StateModel = {}): StateStore {
  let state: StateModel = { ...initialState };
  const listeners = new Set<() => void>();

  function notify(): void {
    for (const listener of listeners) {
      listener();
    }
  }

  return {
    get(path: string): unknown {
      return getByPath(state, path);
    },

    set(path: string, value: unknown): void {
      if (getByPath(state, path) === value) return;
      state = immutableSetByPath(state, path, value);
      notify();
    },

    update(updates: Record<string, unknown>): void {
      let next = state;
      let changed = false;

      for (const [path, value] of Object.entries(updates)) {
        if (getByPath(next, path) !== value) {
          next = immutableSetByPath(next, path, value);
          changed = true;
        }
      }

      if (!changed) return;
      state = next;
      notify();
    },

    /**
     * Update state without notifying subscribers.
     * Returns true if state actually changed.
     * Use this during React render to avoid setState-during-render errors,
     * then call notify() in a useEffect.
     */
    updateSilent(updates: Record<string, unknown>): boolean {
      let next = state;
      let changed = false;

      for (const [path, value] of Object.entries(updates)) {
        if (getByPath(next, path) !== value) {
          next = immutableSetByPath(next, path, value);
          changed = true;
        }
      }

      if (changed) {
        state = next;
      }
      return changed;
    },

    notify,

    getSnapshot(): StateModel {
      return state;
    },

    subscribe(listener: () => void): () => void {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}
