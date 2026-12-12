/**
 * Keybind parsing and matching utilities.
 *
 * Pure functions — no React or @opentui imports — safe for Node/vitest.
 */

export interface ParsedKeybind {
  ctrl: boolean;
  shift: boolean;
  alt: boolean;
  name: string;
}

/**
 * Parse a keybind string like "ctrl+k", "shift+alt+p", "escape", "1"
 * into a structured object.
 */
export function parseKeybind(keybind: string): ParsedKeybind {
  const parts = keybind.toLowerCase().split("+");
  return {
    ctrl: parts.includes("ctrl"),
    shift: parts.includes("shift"),
    alt: parts.includes("alt"),
    name:
      parts.filter((p) => p !== "ctrl" && p !== "shift" && p !== "alt").pop() ??
      "",
  };
}

/**
 * Match a parsed keybind against a keyboard event object.
 * The event should have optional `ctrl`, `shift`, `alt`, and `name` fields.
 */
export function matchKeybind(
  parsed: ParsedKeybind,
  evt: {
    ctrl?: boolean;
    shift?: boolean;
    alt?: boolean;
    name?: string;
  },
): boolean {
  return (
    !!evt.ctrl === parsed.ctrl &&
    !!evt.shift === parsed.shift &&
    !!evt.alt === parsed.alt &&
    evt.name === parsed.name
  );
}
