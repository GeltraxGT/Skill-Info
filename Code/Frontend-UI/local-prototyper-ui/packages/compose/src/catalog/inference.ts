// =============================================================================
// Type Inference Utilities — @prototyperco/compose
// =============================================================================

import type { z } from "zod";
import type { Catalog, ComponentDefinition, ActionDefinition } from "./types";
import type {
  Spec,
  UIElement,
  VisibilityCondition,
  ActionBinding,
} from "../core/types";

// -----------------------------------------------------------------------------
// Type-level inference helpers
// -----------------------------------------------------------------------------

/** Extract the components map from a Catalog. */
export type InferCatalogComponents<C extends Catalog> = C extends {
  components: infer Comps;
}
  ? Comps
  : never;

/** Extract the actions map from a Catalog. */
export type InferCatalogActions<C extends Catalog> = C extends {
  actions: infer Acts;
}
  ? Acts
  : never;

/** Extract inferred props type for a specific component name. */
export type InferComponentProps<
  C extends Catalog,
  K extends string,
> = K extends keyof InferCatalogComponents<C>
  ? InferCatalogComponents<C>[K] extends ComponentDefinition<infer S>
    ? z.infer<S>
    : never
  : never;

/** Extract inferred params type for a specific action name. */
export type InferActionParams<
  C extends Catalog,
  K extends string,
> = K extends keyof InferCatalogActions<C>
  ? InferCatalogActions<C>[K] extends ActionDefinition<infer S>
    ? z.infer<S>
    : never
  : never;

// -----------------------------------------------------------------------------
// Runtime spec builder
// -----------------------------------------------------------------------------

/** Type-safe spec builder for programmatic spec construction. */
export function createSpecBuilder<C extends Catalog>(catalog: C) {
  return {
    /**
     * Create a named UIElement entry.
     *
     * @param key   - Unique element key within the spec
     * @param type  - Component type (must exist in the catalog)
     * @param props - Component props
     * @param options - Optional children, visibility, and event bindings
     */
    element<K extends keyof InferCatalogComponents<C> & string>(
      key: string,
      type: K,
      props: Record<string, unknown>,
      options?: {
        children?: string[];
        visible?: VisibilityCondition;
        on?: Record<string, ActionBinding>;
      },
    ): { key: string; element: UIElement } {
      return {
        key,
        element: { type, props, ...options },
      };
    },

    /**
     * Assemble a complete Spec from named elements.
     *
     * @param root     - Key of the root element
     * @param elements - Flat map of element keys to UIElements
     * @param state    - Optional initial state model
     */
    spec(
      root: string,
      elements: Record<string, UIElement>,
      state?: Record<string, unknown>,
    ): Spec {
      return { root, elements, state };
    },
  };
}
