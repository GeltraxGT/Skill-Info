"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { TooltipProvider } from "@/registry/ui/tooltip";
import { THEME_BUILDER_PAGE_ID } from "../constants";
import { defaultThemeValues } from "../theme-values";
import { useThemeState } from "../hooks/use-theme-state";
import { useCssSync } from "../hooks/use-css-sync";
import { useUndoRedo } from "../hooks/use-undo-redo";
import { useResetVariables } from "../hooks/use-reset-variables";
import { useRandomizeVariables } from "../hooks/use-randomize-variables";
import { withViewTransition } from "@/lib/view-transition";
import { BuilderHeader } from "./builder-header";
import { PreviewContainer } from "./preview-container";
import { ControlDock } from "./control-dock";
import { CodePanel } from "./code-panel";
import { MobileControls } from "./mobile-controls";

export function ThemeBuilder() {
  const [state, setState] = useThemeState();
  const [showCode, setShowCode] = useState(false);
  const [showMobileSheet, setShowMobileSheet] = useState(false);

  // Sync CSS variables to the DOM (two-tier injection)
  useCssSync(state);

  // Sync builder mode to global theme so the site header follows
  const { setTheme } = useTheme();
  useEffect(() => {
    setTheme(state.mode);
  }, [state.mode, setTheme]);

  // Undo/redo via URL history stack
  const undoRedo = useUndoRedo();

  // Reset all variables to defaults
  const resetVariables = useResetVariables(setState);

  // Randomize unlocked variables
  const randomizeRaw = useRandomizeVariables(state, setState);
  const randomizeVariables = useCallback(() => {
    withViewTransition(() => randomizeRaw());
  }, [randomizeRaw]);

  // Stable callbacks to avoid child re-renders
  const toggleCode = useCallback(() => setShowCode((v) => !v), []);
  const closeCode = useCallback(() => setShowCode(false), []);
  const openMobileSheet = useCallback(() => setShowMobileSheet(true), []);
  const setModeRef = useRef((mode: "light" | "dark") => setState({ mode }));
  setModeRef.current = (mode: "light" | "dark") => setState({ mode });
  const setMode = useCallback((mode: "light" | "dark") => {
    withViewTransition(() => setModeRef.current(mode));
  }, []);

  // Check if current state matches defaults (for smart reset button)
  const isDefault = useMemo(() => {
    return (
      Math.abs(state.hue - defaultThemeValues.hue) < 0.0001 &&
      Math.abs(state.chroma - defaultThemeValues.chroma) < 0.0001 &&
      Math.abs(state.lightness - defaultThemeValues.lightness) < 0.0001 &&
      Math.abs(state.grayChroma - defaultThemeValues.grayChroma) < 0.0001 &&
      state.radius === defaultThemeValues.radius &&
      state.font === defaultThemeValues.font &&
      state.lockedVariables.length === 0
    );
  }, [
    state.hue,
    state.chroma,
    state.lightness,
    state.grayChroma,
    state.radius,
    state.font,
    state.lockedVariables,
  ]);

  return (
    <TooltipProvider delay={300}>
      <div
        id={THEME_BUILDER_PAGE_ID}
        data-theme={state.mode}
        className={`fixed inset-x-0 bottom-0 top-14 z-50 flex flex-col overflow-hidden bg-background px-4 sm:px-6 ${state.mode === "dark" ? "dark" : ""}`}
      >
        {/* Header */}
        <div className="shrink-0 border-b bg-surface/80 backdrop-blur-md -mx-4 px-4 sm:-mx-6 sm:px-6">
          <div className="mx-auto max-w-6xl py-3">
            <BuilderHeader
              onShuffle={randomizeVariables}
              onReset={resetVariables}
              onToggleCode={toggleCode}
              showCode={showCode}
              undoRedo={undoRedo}
              mode={state.mode}
              onModeChange={setMode}
              isDefault={isDefault}
              state={state}
            />
          </div>
        </div>

        {/* Scrollable preview area with floating dock */}
        <div className="relative flex-1 min-h-0 overflow-auto">
          {/* Ambient accent glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-[80vh] opacity-[0.07] dark:opacity-[0.12]"
            style={{
              background:
                "radial-gradient(ellipse 80% 50% at 50% 20%, oklch(var(--primary)), transparent)",
            }}
          />

          <div className="mx-auto max-w-5xl px-2 py-8">
            <PreviewContainer />
          </div>

          {/* Floating control dock (sticky inside scroll area) */}
          <ControlDock
            state={state}
            setState={setState}
            onShuffle={randomizeVariables}
            onOpenMobileSheet={openMobileSheet}
          />
        </div>

        {/* Code panel (animated side panel) */}
        <CodePanel state={state} open={showCode} onClose={closeCode} />

        {/* Mobile: Bottom sheet with controls */}
        <MobileControls
          open={showMobileSheet}
          onOpenChange={setShowMobileSheet}
          state={state}
          setState={setState}
        />
      </div>
    </TooltipProvider>
  );
}
