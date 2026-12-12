"use client";

import { useCallback } from "react";
import type { ThemeState, SetThemeState } from "./use-theme-state";

/**
 * Convenience hook for single-variable updates.
 * Returns the current variables and a setVariable(key, value) function.
 */
export function useVariableSetter(state: ThemeState, setState: SetThemeState) {
  const setVariable = useCallback(
    <K extends keyof ThemeState>(key: K, value: ThemeState[K]) => {
      setState({ [key]: value } as Partial<ThemeState>);
    },
    [setState],
  );

  return { variables: state, setVariable };
}
