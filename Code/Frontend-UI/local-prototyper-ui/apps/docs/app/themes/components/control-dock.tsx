"use client";

import { useCallback, useMemo } from "react";
import { Button } from "@/registry/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/registry/ui/popover";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/registry/ui/tooltip";
import { Palette, Shuffle, SlidersHorizontal } from "lucide-react";
import { ChromaSlider } from "./chroma-slider";
import { AccentColorSelector } from "./accent-color-selector";
import { BaseColorSlider } from "./base-color-slider";
import { FontSelector } from "./font-selector";
import { ThemePresets } from "./theme-presets";
import { radiusOptions } from "../constants";
import { toOklchCSS } from "../utils/oklch-helpers";
import { findMatchingTheme, themeLabels } from "../theme-values";
import type { ThemeState, SetThemeState } from "../hooks/use-theme-state";
import type { RadiusId, ThemeVariableKey } from "../constants";

interface ControlDockProps {
  state: ThemeState;
  setState: SetThemeState;
  onShuffle: () => void;
  onOpenMobileSheet: () => void;
}

export function ControlDock({
  state,
  setState,
  onShuffle,
  onOpenMobileSheet,
}: ControlDockProps) {
  const toggleLock = useCallback(
    (key: ThemeVariableKey) => {
      setState((prev) => {
        const current = prev.lockedVariables;
        const next = current.includes(key)
          ? current.filter((k) => k !== key)
          : [...current, key];
        return { lockedVariables: next };
      });
    },
    [setState],
  );

  const hueGradient = useMemo(() => {
    const L = (state.lightness * 100).toFixed(0);
    return `linear-gradient(to right, oklch(${L}% ${state.chroma} 0), oklch(${L}% ${state.chroma} 60), oklch(${L}% ${state.chroma} 120), oklch(${L}% ${state.chroma} 180), oklch(${L}% ${state.chroma} 240), oklch(${L}% ${state.chroma} 300), oklch(${L}% ${state.chroma} 360))`;
  }, [state.lightness, state.chroma]);
  const baseGradient = useMemo(
    () =>
      `linear-gradient(to right, oklch(50% 0 ${state.hue}), oklch(50% 0.02 ${state.hue}))`,
    [state.hue],
  );

  return (
    <>
      {/* Desktop dock */}
      <div
        className="sticky bottom-5 z-30 mx-auto w-fit max-sm:hidden motion-safe:animate-in motion-safe:slide-in-from-bottom-4 motion-safe:fade-in-0 motion-safe:duration-300 motion-reduce:animate-none"
        style={{
          animationTimingFunction: "var(--ease-out-fluid)",
          animationDelay: "300ms",
          animationFillMode: "both",
        }}
      >
        <div className="flex items-center gap-1 rounded-2xl border bg-surface/90 p-1.5 shadow-overlay backdrop-blur-xl">
          {/* Color section */}
          <div className="flex items-center gap-1.5 px-1">
            <AccentSwatch
              hue={state.hue}
              chroma={state.chroma}
              lightness={state.lightness}
              grayChroma={state.grayChroma}
              state={state}
              setState={setState}
              toggleLock={toggleLock}
            />
            <ChromaSlider
              min={0}
              max={360}
              step={1}
              value={state.hue}
              onChange={(hue) => setState({ hue })}
              gradient={hueGradient}
              label="Hue"
              className="h-5 w-32 rounded-full"
              formatValue={(v) => `${v.toFixed(0)}°`}
            />
            <ChromaSlider
              min={0}
              max={0.02}
              step={0.0005}
              value={state.grayChroma}
              onChange={(grayChroma) => setState({ grayChroma })}
              gradient={baseGradient}
              label="Gray Tint"
              className="h-5 w-16 rounded-full"
              formatValue={(v) => v.toFixed(4)}
            />
          </div>

          <div className="mx-0.5 h-6 w-px bg-border" />

          {/* Radius + Font + Presets section */}
          <div className="flex items-center gap-1.5 px-1">
            <RadiusPills
              label="Radius"
              value={state.radius}
              onChange={(radius) => setState({ radius })}
            />
            <FontSelector
              value={state.font}
              onChange={(font) => setState({ font })}
            />
            <PresetsButton state={state} setState={setState} />
          </div>
        </div>
      </div>

      {/* Mobile dock */}
      <div
        className="fixed bottom-4 left-4 right-4 z-30 sm:hidden motion-safe:animate-in motion-safe:slide-in-from-bottom-4 motion-safe:fade-in-0 motion-safe:duration-300 motion-reduce:animate-none"
        style={{
          animationTimingFunction: "var(--ease-out-fluid)",
          animationDelay: "300ms",
          animationFillMode: "both",
        }}
      >
        <div className="flex items-center gap-2 rounded-2xl border bg-surface/90 p-2 shadow-overlay backdrop-blur-xl">
          <AccentSwatch
            hue={state.hue}
            chroma={state.chroma}
            lightness={state.lightness}
            grayChroma={state.grayChroma}
            state={state}
            setState={setState}
            toggleLock={toggleLock}
          />
          <ChromaSlider
            min={0}
            max={360}
            step={1}
            value={state.hue}
            onChange={(hue) => setState({ hue })}
            gradient={hueGradient}
            label="Hue"
            className="h-5 flex-1 rounded-full"
            formatValue={(v) => `${v.toFixed(0)}°`}
          />
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onOpenMobileSheet}
            className="shrink-0"
          >
            <SlidersHorizontal className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onShuffle}
            className="shrink-0"
          >
            <Shuffle className="size-4" />
          </Button>
        </div>
      </div>
    </>
  );
}

// ── AccentSwatch ─────────────────────────────────────────────────────────────

function AccentSwatch({
  hue,
  chroma,
  lightness,
  grayChroma,
  state,
  setState,
  toggleLock,
}: {
  hue: number;
  chroma: number;
  lightness: number;
  grayChroma: number;
  state: ThemeState;
  setState: SetThemeState;
  toggleLock: (key: ThemeVariableKey) => void;
}) {
  return (
    <Popover>
      <Tooltip>
        <PopoverTrigger
          render={
            <TooltipTrigger
              render={
                <button className="size-8 shrink-0 rounded-xl border border-border/50 shadow-surface transition-[transform] duration-150 ease-smooth hover-only:hover:scale-110 motion-safe:active:scale-[0.95] motion-reduce:transition-none" />
              }
            />
          }
          style={{
            background: toOklchCSS({ l: lightness, c: chroma, h: hue }),
          }}
        />
        <TooltipContent side="top">Accent color</TooltipContent>
      </Tooltip>
      <PopoverContent className="w-72 p-4 space-y-4" side="top" sideOffset={12}>
        <AccentColorSelector
          hue={hue}
          chroma={chroma}
          lightness={lightness}
          onHueChange={(h) => setState({ hue: h })}
          onChromaChange={(c) => setState({ chroma: c })}
          onLightnessChange={(l) => setState({ lightness: l })}
          lockedVariables={state.lockedVariables}
          onToggleLock={toggleLock}
        />
        <div className="border-t pt-3">
          <BaseColorSlider
            grayChroma={grayChroma}
            hue={hue}
            onChange={(gc) => setState({ grayChroma: gc })}
            lockedVariables={state.lockedVariables}
            onToggleLock={toggleLock}
          />
        </div>
      </PopoverContent>
    </Popover>
  );
}

// ── RadiusPills ──────────────────────────────────────────────────────────────

function RadiusPills({
  label,
  value,
  onChange,
}: {
  label: string;
  value: RadiusId;
  onChange: (value: RadiusId) => void;
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <div
            role="radiogroup"
            aria-label={`${label} radius`}
            className="flex items-center gap-0.5 rounded-lg bg-surface-secondary p-0.5"
          />
        }
      >
        {radiusOptions.map((r) => {
          const isActive = value === r.id;
          return (
            <button
              key={r.id}
              role="radio"
              aria-checked={isActive}
              aria-label={r.description}
              onClick={() => onChange(r.id)}
              className={`flex size-7 items-center justify-center rounded-md text-[11px] font-medium transition-[color,background-color,box-shadow] duration-150 ease-smooth motion-reduce:transition-none ${
                isActive
                  ? "bg-background text-foreground shadow-field"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {r.label}
            </button>
          );
        })}
      </TooltipTrigger>
      <TooltipContent side="top">
        {label} ({radiusOptions.find((r) => r.id === value)?.description})
      </TooltipContent>
    </Tooltip>
  );
}

// ── PresetsButton ────────────────────────────────────────────────────────────

function PresetsButton({
  state,
  setState,
}: {
  state: ThemeState;
  setState: SetThemeState;
}) {
  const activeTheme = findMatchingTheme({
    hue: state.hue,
    chroma: state.chroma,
    lightness: state.lightness,
    grayChroma: state.grayChroma,
  });
  const themeName = activeTheme ? themeLabels[activeTheme] : "Custom";

  return (
    <Popover>
      <Tooltip>
        <PopoverTrigger
          render={
            <TooltipTrigger
              render={<Button variant="outline" size="icon-sm" />}
            />
          }
        >
          <Palette className="size-3.5" />
        </PopoverTrigger>
        <TooltipContent side="top">Presets ({themeName})</TooltipContent>
      </Tooltip>
      <PopoverContent className="w-auto p-3" side="top" sideOffset={12}>
        <ThemePresets state={state} setState={setState} />
      </PopoverContent>
    </Popover>
  );
}
