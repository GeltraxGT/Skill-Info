"use client";

import { useCallback } from "react";
import { fonts, radiusIds } from "../constants";
import type { ThemeVariableKey } from "../constants";
import type { ThemeState, SetThemeState } from "./use-theme-state";

function randomPick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomInRange(min: number, max: number): number {
  return Math.round((min + Math.random() * (max - min)) * 100) / 100;
}

/**
 * Returns a function that randomizes all unlocked theme variables.
 * Variables in the lockedVariables array are left unchanged.
 */
export function useRandomizeVariables(
  state: ThemeState,
  setState: SetThemeState,
) {
  return useCallback(() => {
    const locked = new Set<ThemeVariableKey>(state.lockedVariables);

    setState({
      hue: locked.has("hue") ? state.hue : Math.floor(Math.random() * 360),
      chroma: locked.has("chroma") ? state.chroma : randomInRange(0.1, 0.26),
      lightness: locked.has("lightness")
        ? state.lightness
        : randomInRange(0.5, 0.85),
      grayChroma: locked.has("grayChroma")
        ? state.grayChroma
        : Math.round(Math.random() * 0.02 * 10000) / 10000,
      radius: locked.has("radius") ? state.radius : randomPick(radiusIds),
      font: locked.has("font")
        ? state.font
        : randomPick(fonts.map((f) => f.id)),
    });
  }, [state, setState]);
}
