"use client";

import { ChromaSlider } from "./chroma-slider";
import { LockableLabel } from "./lockable-label";
import type { ThemeVariableKey } from "../constants";

interface BaseColorSliderProps {
  grayChroma: number;
  hue: number;
  onChange: (grayChroma: number) => void;
  lockedVariables: ThemeVariableKey[];
  onToggleLock: (key: ThemeVariableKey) => void;
}

export function BaseColorSlider({
  grayChroma,
  hue,
  onChange,
  lockedVariables,
  onToggleLock,
}: BaseColorSliderProps) {
  return (
    <div className="space-y-1.5">
      <LockableLabel
        label="Gray Tint"
        variableKey="grayChroma"
        lockedVariables={lockedVariables}
        onToggle={onToggleLock}
        value={grayChroma.toFixed(4)}
      />
      <ChromaSlider
        min={0}
        max={0.02}
        step={0.0005}
        value={grayChroma}
        onChange={onChange}
        gradient={`linear-gradient(to right, oklch(50% 0 ${hue}), oklch(50% 0.02 ${hue}))`}
        label="Gray Tint"
        formatValue={(v) => v.toFixed(4)}
      />
      <p className="text-[10px] text-muted-foreground">
        Adds a subtle tint to grays, matching your accent hue
      </p>
    </div>
  );
}
