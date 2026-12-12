// =============================================================================
// RFC 6902 JSON Patch — @prototyperco/compose
// =============================================================================

import type { JsonPatch } from "./types";
import { getByPath, setByPath, addByPath, removeByPath } from "./path";

/**
 * Deep equality check for the RFC 6902 "test" operation.
 * Handles primitives, null, arrays, and plain objects recursively.
 */
export function deepEqual(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (a === null || b === null) return false;
  if (typeof a !== typeof b) return false;

  if (typeof a !== "object") return false;

  if (Array.isArray(a)) {
    if (!Array.isArray(b)) return false;
    if (a.length !== b.length) return false;
    return a.every((item, i) => deepEqual(item, b[i]));
  }

  // Both are plain objects
  if (Array.isArray(b)) return false;

  const aObj = a as Record<string, unknown>;
  const bObj = b as Record<string, unknown>;
  const aKeys = Object.keys(aObj);
  const bKeys = Object.keys(bObj);

  if (aKeys.length !== bKeys.length) return false;

  return aKeys.every(
    (key) =>
      Object.prototype.hasOwnProperty.call(bObj, key) &&
      deepEqual(aObj[key], bObj[key]),
  );
}

/**
 * Apply a single RFC 6902 JSON Patch operation to a target object.
 * Mutates the target in place.
 *
 * Supported operations:
 * - `add` — insert or create a value (uses RFC 6902 array insert semantics)
 * - `replace` — overwrite an existing value
 * - `remove` — delete a property or splice an array element
 * - `move` — remove from `from`, then add at `path`
 * - `copy` — read from `from`, then add at `path`
 * - `test` — assert that the value at `path` equals `value` (throws on mismatch)
 *
 * @throws {Error} If a `test` operation fails.
 * @throws {Error} If `move` or `copy` is missing the required `from` field.
 */
export function applyPatch(
  target: Record<string, unknown>,
  patch: JsonPatch,
): void {
  switch (patch.op) {
    case "add": {
      addByPath(target, patch.path, patch.value);
      break;
    }

    case "replace": {
      setByPath(target, patch.path, patch.value);
      break;
    }

    case "remove": {
      removeByPath(target, patch.path);
      break;
    }

    case "move": {
      if (patch.from === undefined) {
        throw new Error('JSON Patch "move" operation requires a "from" field');
      }
      const moveValue = getByPath(target, patch.from);
      removeByPath(target, patch.from);
      addByPath(target, patch.path, moveValue);
      break;
    }

    case "copy": {
      if (patch.from === undefined) {
        throw new Error('JSON Patch "copy" operation requires a "from" field');
      }
      const copyValue = getByPath(target, patch.from);
      addByPath(target, patch.path, copyValue);
      break;
    }

    case "test": {
      const actual = getByPath(target, patch.path);
      if (!deepEqual(actual, patch.value)) {
        throw new Error(
          `JSON Patch "test" failed: value at "${patch.path}" is ${JSON.stringify(actual)}, expected ${JSON.stringify(patch.value)}`,
        );
      }
      break;
    }
  }
}

/**
 * Apply an array of RFC 6902 JSON Patch operations sequentially.
 * Mutates the target in place.
 *
 * Operations are applied in order. If a `test` operation fails,
 * an error is thrown and subsequent operations are not applied.
 *
 * @throws {Error} If any `test` operation fails.
 */
export function applyPatches(
  target: Record<string, unknown>,
  patches: JsonPatch[],
): void {
  for (const patch of patches) {
    applyPatch(target, patch);
  }
}
