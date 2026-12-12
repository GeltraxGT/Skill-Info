export type {
  UIElement,
  Spec,
  JsonPatch,
  ThemeParams,
  DesignSession,
  SessionEvent,
} from "./types.js";

export { DEFAULT_THEME, DEFAULT_SPEC, MAX_HISTORY } from "./types.js";

export { SessionStore } from "./store.js";

export {
  getSessionsDir,
  writeSession,
  readSession,
  appendEvent,
  readEvents,
  watchEvents,
  writeActivePointer,
  readActivePointer,
  cleanup,
} from "./ipc.js";
