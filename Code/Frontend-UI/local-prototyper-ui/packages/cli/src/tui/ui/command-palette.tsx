/**
 * Command Palette — searchable command list overlay.
 *
 * Triggered by Ctrl+K. Renders as a dialog overlay showing all registered
 * commands with filtering, keyboard navigation, and mouse support.
 */

import { useState, useMemo } from "react";
import { useKeyboard } from "@opentui/react";

import { useTheme } from "../context/theme.js";
import { filterCommands, type CommandItem } from "./command-palette-data.js";

// Re-export pure helpers for testing
export { filterCommands } from "./command-palette-data.js";
export type { CommandItem } from "./command-palette-data.js";

interface CommandPaletteProps {
  commands: CommandItem[];
  onSelect: (cmd: CommandItem) => void;
  onClose: () => void;
}

export function CommandPalette({
  commands,
  onSelect,
  onClose,
}: CommandPaletteProps) {
  const { colors } = useTheme();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [inputMode, setInputMode] = useState<"keyboard" | "mouse">("keyboard");

  const filtered = useMemo(
    () => filterCommands(commands, query),
    [commands, query],
  );

  // Clamp selectedIndex when filtered list changes
  const clampedIndex = Math.min(
    selectedIndex,
    Math.max(0, filtered.length - 1),
  );

  useKeyboard((evt: any) => {
    if (evt.name === "up") {
      setInputMode("keyboard");
      setSelectedIndex((i) => Math.max(0, i - 1));
      return;
    }
    if (evt.name === "down") {
      setInputMode("keyboard");
      setSelectedIndex((i) => Math.min(filtered.length - 1, i + 1));
      return;
    }
    if (evt.name === "return") {
      if (filtered[clampedIndex]) {
        onSelect(filtered[clampedIndex]);
        onClose();
      }
      return;
    }
    if (evt.name === "escape") {
      onClose();
      return;
    }
    // Backspace
    if (evt.name === "backspace") {
      setQuery((q) => q.slice(0, -1));
      setSelectedIndex(0);
      return;
    }
    // Regular character input
    if (evt.sequence && evt.sequence.length === 1 && !evt.ctrl && !evt.alt) {
      setQuery((q) => q + evt.sequence);
      setSelectedIndex(0);
    }
  });

  return (
    <box
      flexDirection="column"
      border
      borderStyle="rounded"
      borderColor={colors.borderActive}
      maxWidth={60}
      maxHeight={20}
      paddingLeft={1}
      paddingRight={1}
      paddingTop={1}
      paddingBottom={1}
      backgroundColor={colors.backgroundPanel}
    >
      {/* Search input */}
      <box flexShrink={0} flexDirection="row" paddingBottom={1}>
        <text content={"> "} fg={colors.primary} />
        <text
          content={query || "Type a command..."}
          fg={query ? colors.text : colors.textDim}
        />
      </box>

      {/* Filtered list */}
      <scrollbox flexGrow={1}>
        {filtered.length === 0 ? (
          <text content="No matching commands" fg={colors.textDim} />
        ) : (
          filtered.map((cmd, idx) => (
            <box
              key={cmd.value}
              backgroundColor={
                idx === clampedIndex ? colors.backgroundElement : undefined
              }
              flexDirection="row"
              justifyContent="space-between"
              paddingLeft={1}
              paddingRight={1}
              onMouseMove={() => setInputMode("mouse")}
              onMouseDown={() => setSelectedIndex(idx)}
              onMouseOver={() => {
                if (inputMode === "mouse") setSelectedIndex(idx);
              }}
              onMouseUp={() => {
                onSelect(cmd);
                onClose();
              }}
            >
              <box flexDirection="row" gap={1}>
                {cmd.category && (
                  <text content={`[${cmd.category}]`} fg={colors.textDim} />
                )}
                <text
                  content={cmd.title}
                  fg={idx === clampedIndex ? colors.text : colors.textMuted}
                />
              </box>
              <text content={cmd.keybind || ""} fg={colors.textDim} />
            </box>
          ))
        )}
      </scrollbox>
    </box>
  );
}
