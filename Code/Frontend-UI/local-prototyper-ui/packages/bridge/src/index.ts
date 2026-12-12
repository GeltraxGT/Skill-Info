// =============================================================================
// @prototyperco/bridge — Barrel Export
// =============================================================================

// Server
export { BridgeServer, type BridgeServerOptions } from "./server.js";

// Types
export type {
  Spec,
  UIElement,
  ThemeParams,
  SessionMeta,
  SpecOp,
} from "./types.js";
export { DEFAULT_SPEC, DEFAULT_THEME } from "./types.js";

// Y.Doc ↔ Spec conversion
export {
  specToYDoc,
  yDocToSpec,
  yDocToTheme,
  yDocToMeta,
  yDocToThemeCSS,
  elementToYMap,
  yMapToElement,
} from "./yjs/doc-schema.js";

// Operations
export { applyOps, type OpReceipt, type ApplyOpsResult } from "./yjs/ops.js";

// Persistence
export { saveYDoc, loadYDoc, deleteYDoc } from "./persistence.js";

// RPC
export {
  RPCBridge,
  type RPCRequest,
  type RPCResponse,
  type RPCResult,
  type RPCError,
} from "./rpc.js";

// Theme CSS generation
export { generateThemeCSS } from "./theme/generate-css.js";

// Audit
export {
  appendAuditEntry,
  readAuditLog,
  deleteAuditLog,
  type AuditEntry,
} from "./audit.js";
