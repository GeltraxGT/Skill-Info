// Catalog types
export type {
  ComponentDefinition,
  ComponentGroup,
  ActionDefinition,
  CatalogConfig,
  Catalog,
  CatalogValidationResult,
  PromptOptions,
  PromptTemplate,
  PromptContext,
  RegistryEntry,
  Registry,
  EventDefinition,
  UsageContext,
  CompoundStructure,
  SlotDefinition,
} from "./types";

// Catalog builder
export {
  defineComponent,
  defineAction,
  defineCatalog,
  defineRegistry,
} from "./builder";

// Schema utilities
export {
  buildSpecZodSchema,
  validateElementProps,
  expressionSchema,
  stateExpressionSchema,
  itemExpressionSchema,
  indexExpressionSchema,
  bindStateExpressionSchema,
  bindItemExpressionSchema,
  templateExpressionSchema,
  computedExpressionSchema,
  condExpressionSchema,
  visibilityConditionSchema,
  dynamicOf,
} from "./schema";

// Prompt generation
export type { UserPromptOptions } from "./prompt";
export { buildSystemPrompt, buildUserPrompt, formatZodSchema } from "./prompt";

// Composition patterns
export type { CompositionPattern } from "./patterns";
export { getPatterns, matchPatterns } from "./patterns";

// Component alternatives
export type { Alternative } from "./alternatives";
export {
  getAlternatives,
  getAlternativesMap,
  formatAlternatives,
} from "./alternatives";

// Inference utilities
export type {
  InferCatalogComponents,
  InferCatalogActions,
  InferComponentProps,
  InferActionParams,
} from "./inference";
export { createSpecBuilder } from "./inference";
