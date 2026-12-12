// =============================================================================
// Server Entry — @prototyperco/compose/server
// =============================================================================

export { createComposeHandler, createStreamUIHandler } from "./handler";
export type { ComposeHandlerConfig, StreamUIHandlerConfig } from "./handler";
export { createAnthropicProvider } from "./providers/anthropic";
export { createOpenAIProvider } from "./providers/openai";
export type { AIProvider } from "./types";
export { buildRepairPrompt, runRepairLoop } from "./repair";
export type { RepairResult, RepairLoopOptions, RepairInvoker } from "./repair";
