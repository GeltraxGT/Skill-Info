import Link from "next/link";
import { registry, type RegistryItem } from "@/registry/registry";

interface RelatedComponentsProps {
  name: string;
}

/** Only consider UI components (not libs or examples). */
const uiComponents = registry.filter((item) => item.type === "registry:ui");

/** Map from component name to its registry entry for fast lookup. */
const registryMap = new Map<string, RegistryItem>(
  uiComponents.map((item) => [item.name, item]),
);

/**
 * Build a reverse-dependency index: for each component name, list all UI
 * components whose `registryDependencies` include it.
 */
const reverseDeps = new Map<string, string[]>();
for (const item of uiComponents) {
  for (const dep of item.registryDependencies ?? []) {
    if (!reverseDeps.has(dep)) {
      reverseDeps.set(dep, []);
    }
    reverseDeps.get(dep)!.push(item.name);
  }
}

/** Format a registry name into a human-readable title (e.g. "radio-group" -> "Radio Group"). */
function formatName(name: string): string {
  return name
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function RelatedComponents({ name }: RelatedComponentsProps) {
  const entry = registryMap.get(name);
  if (!entry) return null;

  // Forward dependencies: UI components this component depends on.
  const forwardDeps = (entry.registryDependencies ?? [])
    .filter((dep) => registryMap.has(dep))
    .map((dep) => ({ name: dep, relation: "dependency" as const }));

  // Reverse dependencies: UI components that depend on this one.
  const dependents = (reverseDeps.get(name) ?? []).map((dep) => ({
    name: dep,
    relation: "used by" as const,
  }));

  const related = [...forwardDeps, ...dependents];

  if (related.length === 0) return null;

  return (
    <div className="my-8">
      <h2 className="mb-4 text-xl font-semibold tracking-tight">
        Related Components
      </h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {related.map(({ name: relName, relation }) => {
          const relEntry = registryMap.get(relName);
          return (
            <Link
              key={relName}
              href={`/docs/components/${relName}`}
              className="group rounded-lg border border-border bg-card p-4 shadow-surface transition-colors duration-150 ease-smooth motion-reduce:transition-none hover:bg-accent no-highlight"
            >
              <div className="flex items-center justify-between">
                <span className="font-medium text-card-foreground">
                  {formatName(relName)}
                </span>
                <span className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                  {relation}
                </span>
              </div>
              {relEntry?.description && (
                <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2">
                  {relEntry.description}
                </p>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
