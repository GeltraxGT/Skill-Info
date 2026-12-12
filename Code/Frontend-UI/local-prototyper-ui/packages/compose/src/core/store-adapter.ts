import type { StateStore, StateModel } from "./types";
import { getByPath } from "./path";
import { immutableSetByPath } from "./state";

/**
 * Configuration for creating a store adapter that bridges an external
 * state store (Zustand, Redux, etc.) to the StateStore interface.
 */
export interface StoreAdapterConfig {
  /** Return the current state snapshot. */
  getSnapshot: () => StateModel;
  /** Replace the state snapshot. */
  setSnapshot: (state: StateModel) => void;
  /** Subscribe to state changes. Returns an unsubscribe function. */
  subscribe: (listener: () => void) => () => void;
}

/**
 * Create a StateStore adapter that delegates to an external store.
 *
 * This enables plugging in external state management libraries
 * (Zustand, Redux, Jotai, etc.) while maintaining the StateStore interface
 * expected by the stream-ui engine.
 */
export function createStoreAdapter(config: StoreAdapterConfig): StateStore {
  return {
    get(path: string): unknown {
      return getByPath(config.getSnapshot(), path);
    },

    set(path: string, value: unknown): void {
      const current = config.getSnapshot();
      const next = immutableSetByPath(current, path, value);
      if (next !== current) {
        config.setSnapshot(next);
      }
    },

    update(updates: Record<string, unknown>): void {
      let current = config.getSnapshot();
      let changed = false;

      for (const [path, value] of Object.entries(updates)) {
        const next = immutableSetByPath(current, path, value);
        if (next !== current) {
          current = next;
          changed = true;
        }
      }

      if (changed) {
        config.setSnapshot(current);
      }
    },

    updateSilent(updates: Record<string, unknown>): boolean {
      let current = config.getSnapshot();
      let changed = false;

      for (const [path, value] of Object.entries(updates)) {
        const next = immutableSetByPath(current, path, value);
        if (next !== current) {
          current = next;
          changed = true;
        }
      }

      if (changed) {
        config.setSnapshot(current);
      }
      return changed;
    },

    notify(): void {
      // External stores handle their own notifications via setSnapshot,
      // so this is a no-op for adapters.
    },

    getSnapshot(): StateModel {
      return config.getSnapshot();
    },

    subscribe(listener: () => void): () => void {
      return config.subscribe(listener);
    },
  };
}
