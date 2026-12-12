"use client";

import { useEffect } from "react";

type BottomTab =
  | "state"
  | "actions"
  | "validation"
  | "code"
  | "prompt"
  | "setup"
  | "chat";

interface UsePlaygroundShortcutsOptions {
  undoJson: () => void;
  redoJson: () => void;
  handleSimulate: () => void;
  jsonText: string;
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
  bottomOpen: boolean;
  setBottomOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
  setBottomTab: (tab: BottomTab) => void;
}

export function usePlaygroundShortcuts({
  undoJson,
  redoJson,
  handleSimulate,
  jsonText,
  commandPaletteOpen,
  setCommandPaletteOpen,
  bottomOpen,
  setBottomOpen,
  setBottomTab,
}: UsePlaygroundShortcutsOptions) {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const meta = e.metaKey || e.ctrlKey;

      // Don't intercept when in text inputs (except for specific shortcuts)
      const isInput =
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA";

      // Cmd+K: Command palette (always)
      if (meta && e.key === "k") {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
        return;
      }

      // Cmd+L: Focus AI chat (always)
      if (meta && e.key === "l") {
        e.preventDefault();
        setBottomTab("chat");
        setBottomOpen(true);
        requestAnimationFrame(() => {
          const input = document.querySelector(
            '[data-slot="playground-chat-input"]',
          ) as HTMLInputElement;
          input?.focus();
        });
        return;
      }

      // Shortcuts that should NOT fire in text inputs
      if (isInput) return;

      // Cmd+Z: Undo
      if (meta && e.key === "z" && !e.shiftKey) {
        e.preventDefault();
        undoJson();
        return;
      }

      // Cmd+Shift+Z: Redo
      if (meta && e.key === "z" && e.shiftKey) {
        e.preventDefault();
        redoJson();
        return;
      }

      // Cmd+Enter: Run simulation
      if (meta && e.key === "Enter") {
        e.preventDefault();
        handleSimulate();
        return;
      }

      // Cmd+Shift+C: Copy spec (avoids Cmd+S browser Save)
      if (meta && e.shiftKey && e.key === "c") {
        e.preventDefault();
        navigator.clipboard.writeText(jsonText).catch(() => {});
        return;
      }

      // Cmd+Shift+E: Toggle code export (avoids Cmd+E browser search)
      if (meta && e.shiftKey && e.key === "e") {
        e.preventDefault();
        setBottomTab("code");
        setBottomOpen(true);
        return;
      }

      // Cmd+1-7: Switch tabs
      if (meta && e.key >= "1" && e.key <= "7") {
        e.preventDefault();
        const tabs: BottomTab[] = [
          "state",
          "actions",
          "validation",
          "code",
          "prompt",
          "setup",
          "chat",
        ];
        const idx = parseInt(e.key) - 1;
        if (idx < tabs.length) {
          setBottomTab(tabs[idx]);
          setBottomOpen(true);
        }
        return;
      }

      // Escape: Close bottom panel or command palette
      if (e.key === "Escape") {
        if (commandPaletteOpen) {
          setCommandPaletteOpen(false);
        } else if (bottomOpen) {
          setBottomOpen(false);
        }
        return;
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [
    undoJson,
    redoJson,
    handleSimulate,
    jsonText,
    commandPaletteOpen,
    setCommandPaletteOpen,
    bottomOpen,
    setBottomOpen,
    setBottomTab,
  ]);
}
