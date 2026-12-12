/**
 * Parse component name arguments into structured references.
 *
 * Supported formats:
 * - "button"              → { type: "bare", registry: "@prototyper", item: "button" }
 * - "http://..."          → { type: "url",  registry: null, item: "http://..." }
 * - "https://..."         → { type: "url",  registry: null, item: "https://..." }
 * - "@namespace/item"     → { type: "namespaced", registry: "@namespace", item: "item" }
 */

export type ParsedNameType = "bare" | "url" | "namespaced";

export interface ParsedName {
  type: ParsedNameType;
  /** The registry namespace, or null for URL types */
  registry: string | null;
  item: string;
}

/**
 * Parse a single component name or URL into a structured reference.
 */
export function parseName(input: string): ParsedName {
  const trimmed = input.trim();

  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return { type: "url", registry: null, item: trimmed };
  }

  // @namespace/item — extract registry and item separately
  if (trimmed.startsWith("@") && trimmed.includes("/")) {
    const slashIndex = trimmed.indexOf("/");
    const registry = trimmed.slice(0, slashIndex);
    const item = trimmed.slice(slashIndex + 1);
    return { type: "namespaced", registry, item };
  }

  return { type: "bare", registry: "@prototyper", item: trimmed };
}

/**
 * Parse multiple component names.
 */
export function parseNames(inputs: string[]): ParsedName[] {
  return inputs.map(parseName);
}
