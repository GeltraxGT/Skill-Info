import { BASE_URL } from "./constants.js";
import { fetchJSONWithCache } from "./cache.js";
import type { IndexItem } from "./types.js";

/**
 * Fetch the full component index from /r/index.json.
 */
export async function getComponentIndex(): Promise<IndexItem[]> {
  const all = await fetchJSONWithCache<IndexItem[]>(`${BASE_URL}/r/index.json`);
  return all.filter((item) => item.type === "registry:ui");
}

/** Get just the component name strings. */
export async function getComponentNames(): Promise<string[]> {
  const items = await getComponentIndex();
  return items.map((item) => item.name);
}

/** Format component index as grouped text for prompts/tools. */
export function formatComponentList(items: IndexItem[]): string {
  const groups = new Map<string, IndexItem[]>();
  for (const item of items) {
    const cat = item.category || "Other";
    if (!groups.has(cat)) groups.set(cat, []);
    groups.get(cat)!.push(item);
  }

  const lines: string[] = [];
  for (const [category, components] of groups) {
    lines.push(`### ${category}`);
    for (const c of components) {
      const deps =
        c.dependencies.length > 0
          ? ` (deps: ${c.dependencies.join(", ")})`
          : "";
      const examples = c.docs?.examples?.length
        ? ` [${c.docs.examples.length} examples]`
        : "";
      lines.push(`- **${c.name}**: ${c.description}${deps}${examples}`);
    }
    lines.push("");
  }
  return lines.join("\n");
}

/** Autocomplete helper: complete the last segment of a comma-separated string. */
export function completeLastSegment(
  value: string,
  allNames: string[],
): string[] {
  const parts = value.split(",");
  const last = parts[parts.length - 1].trim().toLowerCase();
  const alreadySelected = new Set(
    parts.slice(0, -1).map((p) => p.trim().toLowerCase()),
  );
  return allNames
    .filter((n) => n.startsWith(last) && !alreadySelected.has(n))
    .map((n) => {
      const prefix = parts.slice(0, -1).join(",");
      return prefix ? `${prefix},${n}` : n;
    });
}

/** Safe autocomplete: returns [] on network failure. */
export async function completeComponentNames(value: string): Promise<string[]> {
  try {
    const names = await getComponentNames();
    return completeLastSegment(value, names);
  } catch {
    return [];
  }
}

/** Safe autocomplete for single-value fields (resources). */
export async function completeComponentName(value: string): Promise<string[]> {
  try {
    const names = await getComponentNames();
    return names.filter((c) => c.startsWith(value));
  } catch {
    return [];
  }
}
