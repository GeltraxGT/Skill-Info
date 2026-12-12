// =============================================================================
// AI SDK Entry — @prototyperco/compose/ai-sdk
// =============================================================================

// Types & constants
export { SPEC_DATA_PART_TYPE } from "./types";
export type { SpecDataPart, TextPart, UIMessagePart } from "./types";

// Transform
export {
  createComposeDataTransform,
  createStreamUIDataTransform,
} from "./transform";
export type {
  ComposeDataTransformOptions,
  StreamUIDataTransformOptions,
} from "./transform";

// Helpers
export {
  buildSpecFromParts,
  getTextFromParts,
  isSpecDataPart,
} from "./helpers";

// React hook
export { useComposeMessage, useStreamUIMessage } from "./hook";
export type { UseComposeMessageReturn, UseStreamUIMessageReturn } from "./hook";
