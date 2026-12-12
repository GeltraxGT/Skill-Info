"use client";

import { useCallback } from "react";
import { defaultThemeValues } from "../theme-values";
import type { SetThemeState } from "./use-theme-state";

/**
 * Returns a function that resets all theme variables to defaults,
 * including clearing all locked variables.
 */
export function useResetVariables(setState: SetThemeState) {
  return useCallback(() => {
    setState({
      hue: defaultThemeValues.hue,
      chroma: defaultThemeValues.chroma,
      lightness: defaultThemeValues.lightness,
      grayChroma: defaultThemeValues.grayChroma,
      radius: defaultThemeValues.radius,
      font: defaultThemeValues.font,
      lockedVariables: [],
    });
  }, [setState]);
}
