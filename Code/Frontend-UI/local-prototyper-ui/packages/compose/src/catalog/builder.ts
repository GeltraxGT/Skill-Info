// =============================================================================
// Catalog Builder — @prototyperco/compose
// =============================================================================

import { z } from "zod";
import type {
  ComponentDefinition,
  ActionDefinition,
  CatalogConfig,
  Catalog,
  CatalogValidationResult,
  Registry,
  RegistryEntry,
} from "./types";
import type { SpecIssue } from "../core/spec-validator";
import { buildSpecZodSchema, validateElementProps } from "./schema";

/**
 * Identity helper that defines a component with full type inference on the
 * Zod props schema. Use this in `.catalog.ts` files.
 */
export function defineComponent<T extends z.ZodType>(
  def: ComponentDefinition<T>,
): ComponentDefinition<T> {
  return def;
}

/**
 * Identity helper that defines an action with full type inference on the
 * Zod params schema.
 */
export function defineAction<T extends z.ZodType>(
  def: ActionDefinition<T>,
): ActionDefinition<T> {
  return def;
}

/**
 * Create a compiled Catalog from a config object.
 * The catalog provides validation, JSON Schema export, and introspection.
 */
export function defineCatalog(config: CatalogConfig): Catalog {
  const components = { ...config.components };
  const actions = { ...(config.actions ?? {}) };
  const groups = config.groups;

  let _zodSchema: z.ZodType | null = null;

  const catalog: Catalog = {
    components,
    actions,
    groups,

    validate(spec: unknown): CatalogValidationResult {
      const issues: SpecIssue[] = [];

      // Structural validation via Zod schema
      const schema = catalog.zodSchema();
      const result = schema.safeParse(spec);

      if (!result.success) {
        const zodError = result.error as z.ZodError;
        for (const issue of zodError.issues) {
          issues.push({
            code: issue.code,
            message: issue.message,
            severity: "error",
            path: issue.path.join("."),
          });
        }
        return { valid: false, issues };
      }

      // Structural validation passed — run per-element prop validation
      const parsed = result.data as {
        root: string;
        elements: Record<
          string,
          { type: string; props: Record<string, unknown> }
        >;
      };

      for (const [key, element] of Object.entries(parsed.elements)) {
        const propResult = validateElementProps(element, catalog);
        if (!propResult.valid) {
          for (const err of propResult.errors) {
            issues.push({
              code: "invalid_props",
              message: err,
              severity: "warning",
              elementKey: key,
            });
          }
        }
      }

      return {
        valid: true,
        data: result.data as import("../core/types").Spec,
        issues,
      };
    },

    zodSchema(): z.ZodType {
      if (!_zodSchema) {
        _zodSchema = buildSpecZodSchema(catalog);
      }
      return _zodSchema;
    },

    jsonSchema(): Record<string, unknown> {
      try {
        return z.toJSONSchema(catalog.zodSchema()) as Record<string, unknown>;
      } catch {
        return { type: "object" };
      }
    },

    componentSchemas(): Record<string, unknown> {
      const componentSchemaMap: Record<string, unknown> = {};

      for (const [name, def] of Object.entries(components)) {
        try {
          componentSchemaMap[name] = z.toJSONSchema(def.props);
        } catch {
          componentSchemaMap[name] = { type: "object" };
        }
      }

      const actionSchemaMap: Record<string, unknown> = {};
      for (const [name, def] of Object.entries(actions)) {
        if (def.params) {
          try {
            actionSchemaMap[name] = z.toJSONSchema(def.params);
          } catch {
            actionSchemaMap[name] = { type: "object" };
          }
        }
      }

      return {
        $schema: "http://json-schema.org/draft-07/schema#",
        components: componentSchemaMap,
        actions: actionSchemaMap,
      };
    },

    componentNames(): string[] {
      return Object.keys(components);
    },

    actionNames(): string[] {
      return Object.keys(actions);
    },
  };

  return catalog;
}

/**
 * Wire a catalog to React component renderers.
 * Returns a registry mapping component names to their renderer functions.
 *
 * @typeParam R - The renderer function type (defaults to `(props: any) => unknown`)
 */
export function defineRegistry<R = (props: any) => unknown>(
  catalog: Catalog,
  componentMap: Record<string, R>,
): Registry<R> {
  const registry: Record<string, RegistryEntry<R>> = {};

  for (const name of catalog.componentNames()) {
    const renderer = componentMap[name];
    if (!renderer) {
      if (process.env.NODE_ENV !== "production") {
        console.warn(
          `[stream-ui] Catalog component '${name}' has no renderer in the registry`,
        );
      }
      continue;
    }
    registry[name] = { component: renderer };
  }

  // Warn about renderers not in the catalog
  for (const name of Object.keys(componentMap)) {
    if (!catalog.components[name]) {
      if (process.env.NODE_ENV !== "production") {
        console.warn(
          `[stream-ui] Registry renderer '${name}' is not in the catalog`,
        );
      }
    }
  }

  return { registry, catalog };
}
