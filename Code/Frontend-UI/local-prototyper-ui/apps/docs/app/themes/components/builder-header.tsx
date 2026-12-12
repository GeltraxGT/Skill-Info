"use client";

import { useCallback, useEffect, type ReactNode } from "react";
import { Button } from "@/registry/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/ui/tooltip";
import { Code, Copy, RotateCcw, Shuffle, Undo2, Redo2 } from "lucide-react";
import { toast } from "@/registry/ui/toast";
import { ModeToggle } from "./mode-toggle";
import { findMatchingTheme, themeLabels } from "../theme-values";
import type { ThemeState } from "../hooks/use-theme-state";

interface UndoRedoState {
  canUndo: boolean;
  canRedo: boolean;
  undo: () => void;
  redo: () => void;
}

interface BuilderHeaderProps {
  onShuffle: () => void;
  onReset: () => void;
  onToggleCode: () => void;
  showCode: boolean;
  undoRedo: UndoRedoState;
  mode: "light" | "dark";
  onModeChange: (mode: "light" | "dark") => void;
  isDefault: boolean;
  state: ThemeState;
}

export function BuilderHeader({
  onShuffle,
  onReset,
  onToggleCode,
  showCode,
  undoRedo,
  mode,
  onModeChange,
  isDefault,
  state,
}: BuilderHeaderProps) {
  const shareURL = useCallback(() => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      toast.success("Theme URL copied to clipboard");
    });
  }, []);

  const activeTheme = findMatchingTheme({
    hue: state.hue,
    chroma: state.chroma,
    lightness: state.lightness,
    grayChroma: state.grayChroma,
  });
  const themeName = activeTheme ? themeLabels[activeTheme] : "Custom";

  // Keyboard shortcuts
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if ((e.metaKey || e.ctrlKey) && e.key === "z") {
        e.preventDefault();
        if (e.shiftKey) {
          undoRedo.redo();
        } else {
          undoRedo.undo();
        }
        return;
      }

      if (e.metaKey || e.ctrlKey || e.altKey) return;

      switch (e.key.toLowerCase()) {
        case "r":
          e.preventDefault();
          onShuffle();
          break;
        case "d":
          e.preventDefault();
          if (!isDefault) {
            onReset();
            toast.success("Theme reset to defaults");
          }
          break;
        case "s":
          e.preventDefault();
          onToggleCode();
          break;
        case "m":
          e.preventDefault();
          onModeChange(mode === "light" ? "dark" : "light");
          break;
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    undoRedo,
    onShuffle,
    onReset,
    onToggleCode,
    mode,
    onModeChange,
    isDefault,
  ]);

  return (
    <div className="flex items-center justify-between gap-4">
      {/* Left: Title + theme badge */}
      <div className="flex items-center gap-2">
        <h1 className="font-pixel text-sm font-semibold">Theme Builder</h1>
        <span className="max-sm:hidden rounded-md bg-surface-secondary px-2 py-0.5 text-xs text-muted-foreground">
          {themeName}
        </span>
      </div>

      {/* Center: Mode toggle (hidden on mobile) */}
      <div className="max-sm:hidden">
        <ModeToggle mode={mode} onChange={onModeChange} />
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-1">
        {/* Mobile-only compact mode toggle */}
        <div className="sm:hidden mr-1">
          <ModeToggle mode={mode} onChange={onModeChange} />
        </div>

        <div className="max-sm:hidden flex items-center gap-1">
          <ActionButton
            icon={<Undo2 className="size-3.5" />}
            label="Undo"
            shortcut={"\u2318Z"}
            onClick={() => undoRedo.undo()}
            disabled={!undoRedo.canUndo}
          />
          <ActionButton
            icon={<Redo2 className="size-3.5" />}
            label="Redo"
            shortcut={"\u2318\u21E7Z"}
            onClick={() => undoRedo.redo()}
            disabled={!undoRedo.canRedo}
          />

          <div className="mx-0.5 h-5 w-px bg-border" />

          <ActionButton
            icon={<RotateCcw className="size-3.5" />}
            label="Reset"
            shortcut="D"
            onClick={() => {
              onReset();
              toast.success("Theme reset to defaults");
            }}
            disabled={isDefault}
          />
          <ActionButton
            icon={<Shuffle className="size-3.5" />}
            label="Shuffle"
            shortcut="R"
            onClick={onShuffle}
          />

          <div className="mx-0.5 h-5 w-px bg-border" />

          <ActionButton
            icon={<Copy className="size-3.5" />}
            label="Share URL"
            onClick={shareURL}
          />
        </div>

        <ActionButton
          icon={<Code className="size-3.5" />}
          label="CSS"
          shortcut="S"
          onClick={onToggleCode}
          active={showCode}
        />
      </div>
    </div>
  );
}

// ── ActionButton ─────────────────────────────────────────────────────────────

function ActionButton({
  icon,
  label,
  shortcut,
  onClick,
  disabled,
  active,
}: {
  icon: ReactNode;
  label: string;
  shortcut?: string;
  onClick?: () => void;
  disabled?: boolean;
  active?: boolean;
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant={active ? "default" : "ghost"}
            size="icon-sm"
            onClick={onClick}
            disabled={disabled}
          />
        }
      >
        {icon}
      </TooltipTrigger>
      <TooltipContent side="bottom">
        {label}
        {shortcut && (
          <kbd className="ml-1.5 text-[10px] opacity-60">{shortcut}</kbd>
        )}
      </TooltipContent>
    </Tooltip>
  );
}
