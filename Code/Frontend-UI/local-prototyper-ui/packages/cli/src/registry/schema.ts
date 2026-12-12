/**
 * Enhanced registry types.
 * Re-exports the validated schema from registry-schema.ts and adds
 * the RegistryResolvedTree type used by the resolver.
 */
export {
  registryItemSchema,
  parseRegistryItem,
  type ValidatedRegistryItem,
} from "../registry-schema.js";

/** A single resolved registry item with its dependency metadata intact. */
export interface RegistryResolvedItem {
  name: string;
  type: string;
  description?: string;
  dependencies: string[];
  devDependencies: string[];
  registryDependencies: string[];
  files: Array<{
    path: string;
    type: string;
    content: string;
    target?: string;
  }>;
  catalog?: {
    props: Record<string, unknown>;
    events: string[];
    slots: string[];
    example: Record<string, unknown>;
  };
}

/**
 * The result of resolving a set of component names through the registry.
 * Contains all items (requested + transitive deps) in topological order.
 */
export interface RegistryResolvedTree {
  /** All resolved items in topological order (dependencies before dependents). */
  items: RegistryResolvedItem[];
  /** Names that were requested but resolved as transitive dependencies. */
  transitiveDeps: string[];
  /** Warnings encountered during resolution (e.g. circular deps). */
  warnings: string[];
}
