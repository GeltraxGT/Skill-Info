import { SessionStore } from "./store.js";
import { getSessionsDir } from "./ipc.js";

let _store: SessionStore | null = null;

export function getStore(): SessionStore {
  if (!_store) {
    _store = new SessionStore(getSessionsDir());
    _store.restore();
  }
  return _store;
}

/**
 * Replace the singleton store instance (used by tests).
 */
export function _setStore(store: SessionStore | null): void {
  _store = store;
}
