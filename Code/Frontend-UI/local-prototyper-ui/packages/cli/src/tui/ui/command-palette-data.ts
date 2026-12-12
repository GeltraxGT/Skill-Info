// ---------------------------------------------------------------------------
// Pure data and helpers for the command palette — no React / @opentui imports
// so these can be tested in plain Node/vitest without renderer dependencies.
// ---------------------------------------------------------------------------

export interface CommandItem {
  title: string;
  value: string;
  keybind?: string;
  category?: string;
  onSelect: () => void;
}

/**
 * Filter commands by query string. Matches against title and category
 * (case-insensitive). Returns all commands when query is empty.
 */
export function filterCommands(
  commands: CommandItem[],
  query: string,
): CommandItem[] {
  if (!query) return commands;
  const q = query.toLowerCase();
  return commands.filter(
    (c) =>
      c.title.toLowerCase().includes(q) ||
      (c.category || "").toLowerCase().includes(q),
  );
}
