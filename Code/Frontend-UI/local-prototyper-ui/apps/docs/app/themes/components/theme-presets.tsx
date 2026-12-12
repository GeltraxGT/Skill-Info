"use client";

import { withViewTransition } from "@/lib/view-transition";
import {
  themeIds,
  themeLabels,
  themeValuesById,
  findMatchingTheme,
} from "../theme-values";
import type { ThemeId } from "../theme-values";
import type { ThemeState, SetThemeState } from "../hooks/use-theme-state";

interface ThemePresetsProps {
  state: ThemeState;
  setState: SetThemeState;
}

function getPreviewColor(themeId: ThemeId): string {
  const v = themeValuesById[themeId];
  return `oklch(${(v.lightness * 100).toFixed(0)}% ${v.chroma} ${v.hue})`;
}

export function ThemePresets({ state, setState }: ThemePresetsProps) {
  const activeTheme = findMatchingTheme({
    hue: state.hue,
    chroma: state.chroma,
    lightness: state.lightness,
    grayChroma: state.grayChroma,
    radius: state.radius,
    font: state.font,
  });

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-xs font-medium text-muted-foreground">
          Theme Presets
        </label>
        {activeTheme && (
          <span className="text-xs text-primary font-medium">
            {themeLabels[activeTheme]}
          </span>
        )}
        {!activeTheme && (
          <span className="text-xs text-muted-foreground">Custom</span>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {themeIds.map((id) => {
          const isActive = activeTheme === id;
          return (
            <button
              key={id}
              title={themeLabels[id]}
              onClick={() => {
                withViewTransition(() => {
                  const t = themeValuesById[id];
                  setState({
                    hue: t.hue,
                    chroma: t.chroma,
                    lightness: t.lightness,
                    grayChroma: t.grayChroma,
                    radius: t.radius,
                    font: t.font,
                  });
                });
              }}
              className="group flex flex-col items-center gap-1 no-highlight"
            >
              <div
                className={`size-8 rounded-full border-2 shadow-surface transition-[transform,border-color,box-shadow] duration-150 ease-out-fluid motion-reduce:transition-none hover-only:hover:scale-110 motion-safe:active:scale-[0.95] ${
                  isActive
                    ? "border-primary ring-2 ring-primary/30 scale-110"
                    : "border-border"
                }`}
                style={{ background: getPreviewColor(id) }}
              />
              <span
                className={`text-[9px] transition-colors duration-150 ease-smooth motion-reduce:transition-none max-w-[3.5rem] truncate ${
                  isActive
                    ? "text-foreground font-medium"
                    : "text-muted-foreground group-hover:text-foreground"
                }`}
              >
                {themeLabels[id]}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
