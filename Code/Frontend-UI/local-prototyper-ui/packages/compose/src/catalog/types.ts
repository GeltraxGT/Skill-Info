// =============================================================================
// Catalog Types — @prototyperco/compose
// =============================================================================

import type { z } from "zod";
import type { Spec } from "../core/types";

/**
 * A structured event definition with name, description, and optional payload.
 */
export interface EventDefinition {
  /** Event name (e.g., "change", "press"). */
  name: string;
  /** Human-readable description of when this event fires. */
  description: string;
  /** TypeScript-style payload type (e.g., "{ value: string }" or "{}"). */
  payload?: string;
}

/**
 * Usage context metadata for AI component selection.
 */
export interface UsageContext {
  /** When to use this component (e.g., "Use for primary actions"). */
  whenToUse: string;
  /** Components that compose well with this one. */
  compositionHints?: string[];
  /** True for components that contain other components (Card, Dialog, Form, Tabs). */
  isContainer?: boolean;
  /** True if only valid inside a parent component. */
  isSubComponent?: boolean;
  /** Parent component name if this is a sub-component. */
  parentComponent?: string;
}

/**
 * Compound component structure metadata.
 */
export interface CompoundStructure {
  /** Parent component name. */
  parent: string;
  /** Required child component names. */
  requiredChildren?: string[];
  /** Optional child component names. */
  optionalChildren?: string[];
  /** Short JSX example showing nesting pattern. */
  example: string;
}

/**
 * Structured slot definition.
 */
export interface SlotDefinition {
  /** Human-readable description of the slot. */
  description: string;
  /** Component types allowed in this slot. */
  accepts?: string[];
  /** Whether this slot is required. */
  required?: boolean;
  /** Whether this slot accepts multiple children. */
  multiple?: boolean;
}

/**
 * Definition of a single component in the catalog.
 * Components declare their props schema (Zod), supported events, slots, and
 * an optional example for prompt generation.
 */
export interface ComponentDefinition<T extends z.ZodType = z.ZodType> {
  /** Zod schema for the component's props. */
  props: T;
  /**
   * Events this component can emit.
   * Supports both legacy string[] format and structured EventDefinition[].
   */
  events?: string[] | EventDefinition[];
  /** Named slots for child content. Supports both string[] and structured Record. */
  slots?: string[] | Record<string, SlotDefinition>;
  /** Human-readable description for prompt generation. */
  description: string;
  /** Example props object used in prompt generation. */
  example?: Record<string, unknown>;
  /** Negative guidance — tells the LLM what NOT to do with this component. */
  negativeGuidance?: string;
  /** Usage context metadata for AI component selection. */
  usageContext?: UsageContext;
  /** Compound component structure metadata. */
  compoundStructure?: CompoundStructure;
}

/**
 * Definition of a single action in the catalog.
 * Actions declare their params schema and a description for prompts.
 */
export interface ActionDefinition<T extends z.ZodType = z.ZodType> {
  /** Human-readable description of what this action does. */
  description: string;
  /** Zod schema for the action's parameters. */
  params?: T;
}

/** A named group of components for organized prompt generation. */
export interface ComponentGroup {
  /** Display name for this group (e.g., "Layout", "Forms"). */
  name: string;
  /** Optional description/notes for LLM context. */
  description?: string;
  /** Component type names belonging to this group. */
  components: string[];
}

/**
 * Configuration object passed to `defineCatalog()`.
 */
export interface CatalogConfig {
  /** Map of component type names to their definitions. */
  components: Record<string, ComponentDefinition>;
  /** Optional map of action names to their definitions. */
  actions?: Record<string, ActionDefinition>;
  /** Optional component groups for organized prompt generation. */
  groups?: ComponentGroup[];
}

/**
 * Result of validating a spec against a catalog.
 * Extends the core CatalogValidationResult with parsed data.
 */
export interface CatalogValidationResult {
  valid: boolean;
  data?: Spec;
  issues: import("../core/spec-validator").SpecIssue[];
}

/**
 * Options for prompt generation.
 */
export interface PromptOptions {
  mode?: "generate" | "chat";
  customRules?: string[];
  system?: string;
  template?: PromptTemplate;
  /** User prompt text — used for matching composition patterns. */
  userPrompt?: string;
}

/**
 * A function that generates a prompt string from context.
 */
export type PromptTemplate = (context: PromptContext) => string;

/**
 * Context passed to a prompt template function.
 */
export interface PromptContext {
  catalog: Catalog;
  componentNames: string[];
  actionNames: string[];
  options: PromptOptions;
  formatZodType: (schema: z.ZodType) => string;
  defaultPrompt: string;
}

/**
 * A compiled catalog instance with validation and introspection methods.
 */
export interface Catalog {
  /** Map of component type names to their definitions. */
  components: Record<string, ComponentDefinition>;
  /** Map of action names to their definitions. */
  actions: Record<string, ActionDefinition>;
  /** Component groups (if defined). */
  groups?: ComponentGroup[];
  /** Validate a spec against this catalog. Returns structured result with issues. */
  validate(spec: unknown): CatalogValidationResult;
  /** Full spec Zod schema (lazy-initialized). */
  zodSchema(): z.ZodType;
  /** Full spec as JSON Schema. */
  jsonSchema(): Record<string, unknown>;
  /** Per-component JSON Schemas (the old jsonSchema behavior). */
  componentSchemas(): Record<string, unknown>;
  /** Return all registered component type names. */
  componentNames(): string[];
  /** Return all registered action names. */
  actionNames(): string[];
}

/**
 * A registry entry mapping a catalog component to a React renderer.
 * Generic `R` defaults to `(props: any) => unknown` so the catalog module
 * does not depend on React types directly.
 */
export interface RegistryEntry<R = (props: any) => unknown> {
  component: R;
}

/**
 * A compiled registry mapping component names to their renderers.
 */
export interface Registry<R = (props: any) => unknown> {
  /** Map of component names to renderer entries. */
  registry: Record<string, RegistryEntry<R>>;
  /** The catalog this registry was created from. */
  catalog: Catalog;
}
