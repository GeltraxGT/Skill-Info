"use client";

import {
  parseAsArrayOf,
  parseAsFloat,
  parseAsString,
  parseAsStringLiteral,
  useQueryStates,
} from "nuqs";
import { radiusIds, themeVariableKeys } from "../constants";
import type { RadiusId, ThemeVariableKey } from "../constants";

export function useThemeState() {
  return useQueryStates(
    {
      hue: parseAsFloat.withDefault(253.83),
      chroma: parseAsFloat.withDefault(0.195),
      lightness: parseAsFloat.withDefault(0.6204),
      grayChroma: parseAsFloat.withDefault(0.0015),
      radius: parseAsStringLiteral(radiusIds).withDefault("medium" as RadiusId),
      font: parseAsString.withDefault("geist"),
      mode: parseAsStringLiteral(["light", "dark"] as const).withDefault(
        "light",
      ),
      lockedVariables: parseAsArrayOf(
        parseAsStringLiteral(themeVariableKeys),
      ).withDefault([] as ThemeVariableKey[]),
    },
    { history: "push", throttleMs: 150 },
  );
}

export type ThemeState = ReturnType<typeof useThemeState>[0];
export type SetThemeState = ReturnType<typeof useThemeState>[1];
