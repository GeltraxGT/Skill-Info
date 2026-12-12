import type { RegistryResolvedItem } from "./schema.js";

/**
 * Topological sort using Kahn's algorithm.
 *
 * Orders items so that dependencies come before dependents.
 * Handles circular dependencies gracefully — warns and includes all items.
 *
 * @returns The sorted items and any warnings (e.g. circular dep detection).
 */
export function topologicalSort(items: RegistryResolvedItem[]): {
  sorted: RegistryResolvedItem[];
  warnings: string[];
} {
  const warnings: string[] = [];

  if (items.length === 0) {
    return { sorted: [], warnings };
  }

  // Build name → item lookup
  const itemMap = new Map<string, RegistryResolvedItem>();
  for (const item of items) {
    itemMap.set(item.name, item);
  }

  // Build adjacency graph and in-degree counts
  // Edge: dependency → dependent (dep must come first)
  const inDegree = new Map<string, number>();
  const dependents = new Map<string, string[]>(); // dep → [items that depend on it]

  for (const item of items) {
    if (!inDegree.has(item.name)) {
      inDegree.set(item.name, 0);
    }
    if (!dependents.has(item.name)) {
      dependents.set(item.name, []);
    }

    for (const dep of item.registryDependencies) {
      // Only count edges within our resolved set
      if (!itemMap.has(dep)) continue;

      inDegree.set(item.name, (inDegree.get(item.name) ?? 0) + 1);

      if (!dependents.has(dep)) {
        dependents.set(dep, []);
      }
      dependents.get(dep)!.push(item.name);
    }
  }

  // Kahn's algorithm: process nodes with zero in-degree
  const queue: string[] = [];
  for (const [name, degree] of inDegree) {
    if (degree === 0) {
      queue.push(name);
    }
  }

  const sorted: RegistryResolvedItem[] = [];

  while (queue.length > 0) {
    const name = queue.shift()!;
    const item = itemMap.get(name);
    if (item) {
      sorted.push(item);
    }

    for (const dependent of dependents.get(name) ?? []) {
      const newDegree = (inDegree.get(dependent) ?? 1) - 1;
      inDegree.set(dependent, newDegree);
      if (newDegree === 0) {
        queue.push(dependent);
      }
    }
  }

  // If not all items were processed, we have circular dependencies
  if (sorted.length < items.length) {
    const remaining = items.filter((item) => !sorted.includes(item));
    const cycleNames = remaining.map((r) => r.name).join(", ");
    warnings.push(
      `Circular dependency detected among: ${cycleNames}. Including all items.`,
    );
    // Include remaining items at the end
    sorted.push(...remaining);
  }

  return { sorted, warnings };
}
