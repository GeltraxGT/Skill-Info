// Core types
export type {
  // Expression types
  StateExpression,
  ItemExpression,
  IndexExpression,
  BindStateExpression,
  BindItemExpression,
  CondExpression,
  ComputedExpression,
  TemplateExpression,
  Expression,
  DynamicValue,
  DynamicString,
  DynamicNumber,
  DynamicBoolean,
  // Visibility
  StateCondition,
  ItemCondition,
  IndexCondition,
  SingleCondition,
  AndCondition,
  OrCondition,
  VisibilityCondition,
  // Repeat
  RepeatBinding,
  // Actions
  ActionConfirm,
  ActionOnSuccess,
  ActionOnError,
  ActionBinding,
  // Spec
  UIElement,
  FlatElement,
  ComparisonValue,
  Spec,
  // State
  StateModel,
  StateStore,
  // Patch
  JsonPatch,
  // Validation
  ValidationCheck,
  ValidationConfig,
} from "./types";

// Path utilities
export {
  parseJsonPointer,
  getByPath,
  setByPath,
  addByPath,
  removeByPath,
} from "./path";

// Patch utilities
export { deepEqual, applyPatch, applyPatches } from "./patch";

// State store
export {
  immutableSetByPath,
  createStateStore,
  flattenToPointers,
} from "./state";

// Prop resolution
export type { ComputedFunction, PropResolutionContext } from "./props";
export {
  isStateExpression,
  isItemExpression,
  isIndexExpression,
  isBindStateExpression,
  isBindItemExpression,
  isCondExpression,
  isComputedExpression,
  isTemplateExpression,
  resolvePropValue,
  resolveElementProps,
  resolveBindings,
  resolveActionParam,
} from "./props";

// Visibility
export type { VisibilityContext } from "./visibility";
export {
  isStateCondition,
  isItemCondition,
  isIndexCondition,
  isAndCondition,
  isOrCondition,
  isSingleCondition,
  evaluateVisibility,
  evaluateCondition,
  visibility,
} from "./visibility";

// Actions
export type {
  ActionExecutionContext,
  ActionHandler,
  ResolvedAction,
} from "./actions";
export {
  interpolateString,
  resolveAction,
  executeAction,
  builtInActions,
} from "./actions";

// Validation
export type {
  ValidationContext,
  ValidationFunction,
  ValidationCheckResult,
  ValidationResult,
} from "./validation";
export {
  builtInValidators,
  runValidationCheck,
  runValidation,
} from "./validation";

// Streaming
export type { StreamCompiler } from "./stream";
export { parseStreamLine, createStreamCompiler, nestedToFlat } from "./stream";

// Mixed stream parser
export type { MixedStreamCallbacks, MixedStreamParser } from "./mixed-stream";
export { createMixedStreamParser } from "./mixed-stream";

// AI SDK integration
export type {
  AIComposeOptions,
  ComposeTransform,
  AIStreamUIOptions,
  StreamUITransform,
} from "./ai-sdk";
export {
  createComposeTransform,
  pipeCompose,
  createStreamUITransform,
  pipeStreamUI,
} from "./ai-sdk";

// Spec validation
export type {
  SpecIssue,
  SpecValidationResult,
  ValidateSpecOptions,
} from "./spec-validator";
export { validateSpec, autoFixSpec, formatSpecIssues } from "./spec-validator";

// Store adapter
export type { StoreAdapterConfig } from "./store-adapter";
export { createStoreAdapter } from "./store-adapter";

// Helpers
export { actionBinding, check } from "./helpers";

// Analysis utilities
export type { SpecStats } from "./analysis";
export {
  traverseSpec,
  collectUsedComponents,
  collectStatePaths,
  collectActions,
  findElements,
  getAncestors,
  findOrphanedElements,
  getSpecStats,
} from "./analysis";
