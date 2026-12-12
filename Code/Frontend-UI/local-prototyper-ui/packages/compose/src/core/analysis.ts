// =============================================================================
// Spec Analysis Utilities — @prototyperco/compose
// =============================================================================

import type {
  Spec,
  UIElement,
  ActionBinding,
  VisibilityCondition,
} from "./types";

// -----------------------------------------------------------------------------
// Stats interface
// -----------------------------------------------------------------------------

/** Summary statistics for a UI spec. */
export interface SpecStats {
  /** Total number of elements in the spec (including unreachable ones). */
  elementCount: number;
  /** Number of distinct component types used. */
  componentTypes: number;
  /** Number of distinct state paths referenced. */
  statePathCount: number;
  /** Number of distinct actions referenced. */
  actionCount: number;
  /** Maximum nesting depth (root = 0). */
  maxDepth: number;
  /** Whether any element has a `validation` prop. */
  hasValidation: boolean;
  /** Whether any element uses `repeat`. */
  hasRepeat: boolean;
  /** Whether any element uses `watch`. */
  hasWatch: boolean;
  /** Whether any element uses `visible`. */
  hasVisibility: boolean;
}

// -----------------------------------------------------------------------------
// traverseSpec
// -----------------------------------------------------------------------------

/**
 * Depth-first traversal of a spec tree starting from `spec.root`.
 *
 * @param spec - The spec to traverse.
 * @param visitor - Callback invoked for each element. Return `false` to skip the subtree.
 * @returns void
 *
 * @example
 * ```ts
 * traverseSpec(spec, (element, key, depth) => {
 *   console.log(`${"  ".repeat(depth)}${key}: ${element.type}`)
 * })
 * ```
 */
export function traverseSpec(
  spec: Spec,
  visitor: (element: UIElement, key: string, depth: number) => boolean | void,
): void {
  function dfs(key: string, depth: number): void {
    const element = spec.elements[key];
    if (!element) return;

    const result = visitor(element, key, depth);
    if (result === false) return;

    if (element.children) {
      for (const childKey of element.children) {
        dfs(childKey, depth + 1);
      }
    }
  }

  if (spec.root) {
    dfs(spec.root, 0);
  }
}

// -----------------------------------------------------------------------------
// collectUsedComponents
// -----------------------------------------------------------------------------

/**
 * Collect all distinct component type names used in the spec.
 *
 * @param spec - The spec to analyze.
 * @returns A set of component type strings.
 *
 * @example
 * ```ts
 * const types = collectUsedComponents(spec)
 * // Set { "Container", "Button", "Text" }
 * ```
 */
export function collectUsedComponents(spec: Spec): Set<string> {
  const types = new Set<string>();
  traverseSpec(spec, (element) => {
    types.add(element.type);
  });
  return types;
}

// -----------------------------------------------------------------------------
// collectStatePaths
// -----------------------------------------------------------------------------

/**
 * Collect all state paths referenced anywhere in the spec.
 *
 * Scans props (recursively for `$state` and `$bindState` expressions),
 * visibility conditions, action params, watch keys, and repeat sources.
 *
 * @param spec - The spec to analyze.
 * @returns A set of state path strings.
 *
 * @example
 * ```ts
 * const paths = collectStatePaths(spec)
 * // Set { "/count", "/name", "/showText", "/buttonLabel" }
 * ```
 */
export function collectStatePaths(spec: Spec): Set<string> {
  const paths = new Set<string>();

  traverseSpec(spec, (element) => {
    // Props
    scanForStatePaths(element.props, paths);

    // Visibility
    if (element.visible !== undefined) {
      scanVisibilityForPaths(element.visible, paths);
    }

    // On (actions)
    if (element.on) {
      for (const rawBinding of Object.values(element.on)) {
        const bindings = Array.isArray(rawBinding) ? rawBinding : [rawBinding];
        for (const binding of bindings) {
          if (binding.params) scanForStatePaths(binding.params, paths);
        }
      }
    }

    // Watch keys and action params
    if (element.watch) {
      for (const watchPath of Object.keys(element.watch)) {
        paths.add(watchPath);
      }
      for (const rawBinding of Object.values(element.watch)) {
        const bindings = Array.isArray(rawBinding) ? rawBinding : [rawBinding];
        for (const binding of bindings) {
          if (binding.params) scanForStatePaths(binding.params, paths);
        }
      }
    }

    // Repeat
    if (element.repeat) {
      paths.add(element.repeat.source);
    }
  });

  return paths;
}

/**
 * Recursively scan an object for `$state` and `$bindState` expressions,
 * adding found paths to the provided set.
 */
function scanForStatePaths(obj: unknown, paths: Set<string>): void {
  if (typeof obj !== "object" || obj === null) return;

  const record = obj as Record<string, unknown>;

  if ("$state" in record) {
    paths.add(record.$state as string);
    return;
  }
  if ("$bindState" in record) {
    paths.add(record.$bindState as string);
    return;
  }

  if (Array.isArray(obj)) {
    for (const item of obj) scanForStatePaths(item, paths);
  } else {
    for (const value of Object.values(record)) {
      scanForStatePaths(value, paths);
    }
  }
}

/**
 * Recursively scan a visibility condition for `$state` paths.
 */
function scanVisibilityForPaths(
  cond: VisibilityCondition,
  paths: Set<string>,
): void {
  if (typeof cond === "boolean") return;

  if (Array.isArray(cond)) {
    for (const c of cond) scanVisibilityForPaths(c, paths);
    return;
  }

  if (typeof cond !== "object" || cond === null) return;

  const obj = cond as unknown as Record<string, unknown>;
  if ("$state" in obj) paths.add(obj.$state as string);
  if ("$and" in obj) {
    for (const c of obj.$and as VisibilityCondition[]) {
      scanVisibilityForPaths(c, paths);
    }
  }
  if ("$or" in obj) {
    for (const c of obj.$or as VisibilityCondition[]) {
      scanVisibilityForPaths(c, paths);
    }
  }
}

// -----------------------------------------------------------------------------
// collectActions
// -----------------------------------------------------------------------------

/**
 * Collect all distinct action names referenced in `on` and `watch` bindings.
 *
 * @param spec - The spec to analyze.
 * @returns A set of action name strings.
 *
 * @example
 * ```ts
 * const actions = collectActions(spec)
 * // Set { "setState", "validate" }
 * ```
 */
export function collectActions(spec: Spec): Set<string> {
  const actions = new Set<string>();

  traverseSpec(spec, (element) => {
    if (element.on) {
      for (const rawBinding of Object.values(element.on)) {
        const bindings = Array.isArray(rawBinding) ? rawBinding : [rawBinding];
        for (const binding of bindings) {
          actions.add(binding.action);
        }
      }
    }
    if (element.watch) {
      for (const rawBinding of Object.values(element.watch)) {
        const bindings = Array.isArray(rawBinding) ? rawBinding : [rawBinding];
        for (const binding of bindings) {
          actions.add(binding.action);
        }
      }
    }
  });

  return actions;
}

// -----------------------------------------------------------------------------
// findElements
// -----------------------------------------------------------------------------

/**
 * Find all elements matching a predicate, returned in DFS order.
 *
 * @param spec - The spec to search.
 * @param predicate - Function that returns `true` for matching elements.
 * @returns Array of `{ key, element }` pairs.
 *
 * @example
 * ```ts
 * const buttons = findElements(spec, (el) => el.type === "Button")
 * ```
 */
export function findElements(
  spec: Spec,
  predicate: (element: UIElement, key: string) => boolean,
): Array<{ key: string; element: UIElement }> {
  const results: Array<{ key: string; element: UIElement }> = [];
  traverseSpec(spec, (element, key) => {
    if (predicate(element, key)) results.push({ key, element });
  });
  return results;
}

// -----------------------------------------------------------------------------
// getAncestors
// -----------------------------------------------------------------------------

/**
 * Get the ancestor chain from the root to the parent of the target element.
 *
 * @param spec - The spec to search.
 * @param targetKey - The element key to find ancestors for.
 * @returns Array of ancestor keys from root to direct parent (exclusive of `targetKey`).
 *
 * @example
 * ```ts
 * const ancestors = getAncestors(spec, "deepChild")
 * // ["root", "middleContainer"]
 * ```
 */
export function getAncestors(spec: Spec, targetKey: string): string[] {
  const ancestors: string[] = [];

  function dfs(key: string, path: string[]): boolean {
    if (key === targetKey) {
      ancestors.push(...path);
      return true;
    }
    const element = spec.elements[key];
    if (!element?.children) return false;
    for (const childKey of element.children) {
      if (dfs(childKey, [...path, key])) return true;
    }
    return false;
  }

  if (spec.root && spec.root !== targetKey) {
    dfs(spec.root, []);
  }

  return ancestors;
}

// -----------------------------------------------------------------------------
// findOrphanedElements
// -----------------------------------------------------------------------------

/**
 * Find element keys that are defined in the spec but not reachable from the root.
 *
 * @param spec - The spec to analyze.
 * @returns Array of orphaned element keys.
 *
 * @example
 * ```ts
 * const orphans = findOrphanedElements(spec)
 * // ["unusedPanel"]
 * ```
 */
export function findOrphanedElements(spec: Spec): string[] {
  const reachable = new Set<string>();
  traverseSpec(spec, (_, key) => {
    reachable.add(key);
  });

  return Object.keys(spec.elements).filter((key) => !reachable.has(key));
}

// -----------------------------------------------------------------------------
// getSpecStats
// -----------------------------------------------------------------------------

/**
 * Compute summary statistics for a spec.
 *
 * @param spec - The spec to analyze.
 * @returns A `SpecStats` object with element count, depth, feature flags, etc.
 *
 * @example
 * ```ts
 * const stats = getSpecStats(spec)
 * console.log(stats.elementCount, stats.maxDepth)
 * ```
 */
export function getSpecStats(spec: Spec): SpecStats {
  let maxDepth = 0;
  let hasValidation = false;
  let hasRepeat = false;
  let hasWatch = false;
  let hasVisibility = false;

  traverseSpec(spec, (element, _key, depth) => {
    if (depth > maxDepth) maxDepth = depth;
    if (element.repeat) hasRepeat = true;
    if (element.watch && Object.keys(element.watch).length > 0) hasWatch = true;
    if (element.visible !== undefined) hasVisibility = true;
    if (element.props.validation) hasValidation = true;
  });

  const components = collectUsedComponents(spec);
  const statePaths = collectStatePaths(spec);
  const actions = collectActions(spec);

  return {
    elementCount: Object.keys(spec.elements).length,
    componentTypes: components.size,
    statePathCount: statePaths.size,
    actionCount: actions.size,
    maxDepth,
    hasValidation,
    hasRepeat,
    hasWatch,
    hasVisibility,
  };
}
