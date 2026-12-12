// =============================================================================
// Catalog Schema — Zod schemas for expressions, visibility, and full spec
// =============================================================================

import { z } from "zod";
import type { Catalog } from "./types";

// -----------------------------------------------------------------------------
// Expression schemas
// -----------------------------------------------------------------------------

export const stateExpressionSchema = z.object({ $state: z.string() });
export const itemExpressionSchema = z.object({ $item: z.string() });
export const indexExpressionSchema = z.object({ $index: z.literal(true) });
export const bindStateExpressionSchema = z.object({ $bindState: z.string() });
export const bindItemExpressionSchema = z.object({ $bindItem: z.string() });
export const templateExpressionSchema = z.object({ $template: z.string() });

export const computedExpressionSchema = z.object({
  $computed: z.string(),
  args: z.record(z.string(), z.unknown()).optional(),
});

// -----------------------------------------------------------------------------
// Comparison & visibility schemas
// -----------------------------------------------------------------------------

export const comparisonValueSchema = z.union([
  z.number(),
  stateExpressionSchema,
]);

export const comparisonOperatorsSchema = z
  .object({
    eq: z.unknown().optional(),
    neq: z.unknown().optional(),
    gt: comparisonValueSchema.optional(),
    gte: comparisonValueSchema.optional(),
    lt: comparisonValueSchema.optional(),
    lte: comparisonValueSchema.optional(),
    not: z.boolean().optional(),
  })
  .passthrough();

const stateConditionSchema = z
  .object({ $state: z.string() })
  .and(comparisonOperatorsSchema);

const itemConditionSchema = z
  .object({ $item: z.string() })
  .and(comparisonOperatorsSchema);

const indexConditionSchema = z
  .object({ $index: z.literal(true) })
  .and(comparisonOperatorsSchema);

export const singleConditionSchema = z.union([
  stateConditionSchema,
  itemConditionSchema,
  indexConditionSchema,
]);

export const visibilityConditionSchema: z.ZodType = z.lazy(() =>
  z.union([
    z.boolean(),
    singleConditionSchema,
    z.array(singleConditionSchema),
    z.object({ $and: z.array(visibilityConditionSchema) }),
    z.object({ $or: z.array(visibilityConditionSchema) }),
  ]),
);

// -----------------------------------------------------------------------------
// Cond expression (depends on visibility)
// -----------------------------------------------------------------------------

export const condExpressionSchema = z.object({
  $cond: visibilityConditionSchema,
  $then: z.unknown(),
  $else: z.unknown().optional(),
});

// -----------------------------------------------------------------------------
// Union of all expression types
// -----------------------------------------------------------------------------

export const expressionSchema = z.union([
  stateExpressionSchema,
  itemExpressionSchema,
  indexExpressionSchema,
  bindStateExpressionSchema,
  bindItemExpressionSchema,
  condExpressionSchema,
  computedExpressionSchema,
  templateExpressionSchema,
]);

// -----------------------------------------------------------------------------
// dynamicOf helper
// -----------------------------------------------------------------------------

/**
 * Wraps any base schema to also accept expression objects.
 * Use for prop schemas where values can be literals or dynamic expressions.
 */
export function dynamicOf<T extends z.ZodType>(baseSchema: T): z.ZodType {
  return z.union([baseSchema, expressionSchema]);
}

// -----------------------------------------------------------------------------
// Full spec schema builder
// -----------------------------------------------------------------------------

/**
 * Build a Zod schema that validates a complete Spec against a catalog.
 * Component types are checked against the catalog's registered components.
 */
export function buildSpecZodSchema(catalog: Catalog): z.ZodType {
  const componentNames = catalog.componentNames();
  // const allActionNames = [
  //   ...catalog.actionNames(),
  //   "setState", "pushState", "removeState", "toggleState", "navigate",
  // ]

  const actionConfirmSchema = z.object({
    title: z.string(),
    message: z.string().optional(),
    confirmLabel: z.string().optional(),
    cancelLabel: z.string().optional(),
  });

  const actionOnSuccessSchema = z.union([
    z.object({ navigate: z.string() }),
    z.object({ set: z.record(z.string(), z.unknown()) }),
    z.object({
      action: z.string(),
      params: z.record(z.string(), z.unknown()).optional(),
    }),
  ]);

  const actionOnErrorSchema = z.union([
    z.object({ set: z.record(z.string(), z.unknown()) }),
    z.object({
      action: z.string(),
      params: z.record(z.string(), z.unknown()).optional(),
    }),
  ]);

  const actionBindingSchema = z.object({
    action: z.string(),
    params: z.record(z.string(), z.unknown()).optional(),
    confirm: actionConfirmSchema.optional(),
    onSuccess: actionOnSuccessSchema.optional(),
    onError: actionOnErrorSchema.optional(),
    preventDefault: z.boolean().optional(),
  });

  const repeatBindingSchema = z.object({
    source: z.string(),
    itemKey: z.string().optional(),
  });

  const elementSchema = z.object({
    type:
      componentNames.length > 0
        ? z.enum(componentNames as [string, ...string[]])
        : z.string(),
    props: z.record(z.string(), z.unknown()),
    children: z.array(z.string()).optional(),
    visible: visibilityConditionSchema.optional(),
    on: z
      .record(
        z.string(),
        z.union([actionBindingSchema, z.array(actionBindingSchema)]),
      )
      .optional(),
    repeat: repeatBindingSchema.optional(),
    watch: z
      .record(
        z.string(),
        z.union([actionBindingSchema, z.array(actionBindingSchema)]),
      )
      .optional(),
  });

  const specSchema = z
    .object({
      root: z.string(),
      elements: z.record(z.string(), elementSchema),
      state: z.record(z.string(), z.unknown()).optional(),
    })
    .refine((spec) => spec.root in spec.elements, {
      message: "root element key must exist in elements",
    });

  return specSchema;
}

// -----------------------------------------------------------------------------
// Per-element prop validator
// -----------------------------------------------------------------------------

/**
 * Validate an element's literal props against its component schema.
 * Expression objects are stripped before validation since they can't
 * be statically checked.
 */
export function validateElementProps(
  element: { type: string; props: Record<string, unknown> },
  catalog: Catalog,
): { valid: boolean; errors: string[] } {
  const def = catalog.components[element.type];
  if (!def)
    return { valid: false, errors: [`Unknown component: ${element.type}`] };

  const literalProps = stripExpressions(element.props);
  const result = def.props.safeParse(literalProps);
  if (result.success) return { valid: true, errors: [] };

  const errors = (result.error as z.ZodError).issues.map(
    (issue) => `${element.type}.${issue.path.join(".")}: ${issue.message}`,
  );
  return { valid: false, errors };
}

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

/** Recursively strip expression objects from props, keeping only literals. */
function stripExpressions(
  props: Record<string, unknown>,
): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(props)) {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      const obj = value as Record<string, unknown>;
      if (
        "$state" in obj ||
        "$item" in obj ||
        "$index" in obj ||
        "$bindState" in obj ||
        "$bindItem" in obj ||
        "$cond" in obj ||
        "$computed" in obj ||
        "$template" in obj
      ) {
        continue; // Skip expressions
      }
      result[key] = stripExpressions(obj as Record<string, unknown>);
    } else {
      result[key] = value;
    }
  }
  return result;
}
