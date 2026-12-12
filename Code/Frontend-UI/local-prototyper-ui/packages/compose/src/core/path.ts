// =============================================================================
// JSON Pointer (RFC 6901) Utilities — @prototyperco/compose
// =============================================================================

/**
 * Unescape a single JSON Pointer token per RFC 6901 Section 4.
 * Order matters: `~1` → `/` first, then `~0` → `~`.
 */
function unescapeToken(token: string): string {
  return token.replace(/~1/g, "/").replace(/~0/g, "~");
}

/**
 * Parse a JSON Pointer path into an array of unescaped segments.
 * Leading `/` is stripped. An empty string returns an empty array.
 */
export function parseJsonPointer(path: string): string[] {
  if (typeof path !== "string") {
    throw new Error(
      `[stream-ui] parseJsonPointer expected a string path, got ${typeof path}: ${JSON.stringify(path)}`,
    );
  }
  if (path === "") return [];
  const raw = path.startsWith("/") ? path.slice(1) : path;
  return raw.split("/").map(unescapeToken);
}

/**
 * Check whether a string represents a numeric array index.
 */
function isNumericIndex(str: string): boolean {
  return /^\d+$/.test(str);
}

/**
 * Get a value from a nested object/array by JSON Pointer path.
 * Returns `undefined` if any segment along the path does not exist.
 * An empty path returns the root object.
 */
export function getByPath(obj: unknown, path: string): unknown {
  if (path === "") return obj;

  const segments = parseJsonPointer(path);
  let current: unknown = obj;

  for (const segment of segments) {
    if (current === null || current === undefined) return undefined;

    if (Array.isArray(current)) {
      const index = parseInt(segment, 10);
      current = current[index];
    } else if (typeof current === "object") {
      current = (current as Record<string, unknown>)[segment];
    } else {
      return undefined;
    }
  }

  return current;
}

/**
 * Set a value in a nested object by JSON Pointer path (mutating).
 * Creates intermediate objects or arrays as needed.
 */
export function setByPath(
  obj: Record<string, unknown>,
  path: string,
  value: unknown,
): void {
  const segments = parseJsonPointer(path);
  if (segments.length === 0) return;

  let current: Record<string, unknown> | unknown[] = obj;

  for (let i = 0; i < segments.length - 1; i++) {
    const segment = segments[i]!;
    const nextSegment = segments[i + 1]!;
    const nextIsArray = isNumericIndex(nextSegment) || nextSegment === "-";

    if (Array.isArray(current)) {
      const index = parseInt(segment, 10);
      if (current[index] == null || typeof current[index] !== "object") {
        current[index] = nextIsArray ? [] : {};
      }
      current = current[index] as Record<string, unknown> | unknown[];
    } else {
      if (
        !(segment in current) ||
        current[segment] == null ||
        typeof current[segment] !== "object"
      ) {
        current[segment] = nextIsArray ? [] : {};
      }
      current = current[segment] as Record<string, unknown> | unknown[];
    }
  }

  const last = segments[segments.length - 1]!;
  if (Array.isArray(current)) {
    if (last === "-") {
      current.push(value);
    } else {
      current[parseInt(last, 10)] = value;
    }
  } else {
    current[last] = value;
  }
}

/**
 * Add a value per RFC 6902 "add" semantics (mutating).
 * For objects: creates or replaces the member.
 * For arrays: `-` appends, numeric index inserts with splice.
 */
export function addByPath(
  obj: Record<string, unknown>,
  path: string,
  value: unknown,
): void {
  const segments = parseJsonPointer(path);
  if (segments.length === 0) return;

  let current: Record<string, unknown> | unknown[] = obj;

  for (let i = 0; i < segments.length - 1; i++) {
    const segment = segments[i]!;
    const nextSegment = segments[i + 1]!;
    const nextIsArray = isNumericIndex(nextSegment) || nextSegment === "-";

    if (Array.isArray(current)) {
      const index = parseInt(segment, 10);
      if (current[index] == null || typeof current[index] !== "object") {
        current[index] = nextIsArray ? [] : {};
      }
      current = current[index] as Record<string, unknown> | unknown[];
    } else {
      if (
        !(segment in current) ||
        current[segment] == null ||
        typeof current[segment] !== "object"
      ) {
        current[segment] = nextIsArray ? [] : {};
      }
      current = current[segment] as Record<string, unknown> | unknown[];
    }
  }

  const last = segments[segments.length - 1]!;
  if (Array.isArray(current)) {
    if (last === "-") {
      current.push(value);
    } else {
      const index = parseInt(last, 10);
      current.splice(index, 0, value);
    }
  } else {
    current[last] = value;
  }
}

/**
 * Remove a value per RFC 6902 "remove" semantics (mutating).
 * For objects: deletes the property.
 * For arrays: splices out the element at the given index.
 */
export function removeByPath(obj: Record<string, unknown>, path: string): void {
  const segments = parseJsonPointer(path);
  if (segments.length === 0) return;

  let current: Record<string, unknown> | unknown[] = obj;

  for (let i = 0; i < segments.length - 1; i++) {
    const segment = segments[i]!;

    if (Array.isArray(current)) {
      const index = parseInt(segment, 10);
      if (current[index] == null || typeof current[index] !== "object") return;
      current = current[index] as Record<string, unknown> | unknown[];
    } else {
      if (
        !(segment in current) ||
        current[segment] == null ||
        typeof current[segment] !== "object"
      )
        return;
      current = current[segment] as Record<string, unknown> | unknown[];
    }
  }

  const last = segments[segments.length - 1]!;
  if (Array.isArray(current)) {
    const index = parseInt(last, 10);
    if (index >= 0 && index < current.length) {
      current.splice(index, 1);
    }
  } else {
    delete current[last];
  }
}
