"use client";

import { toOklchCSS } from "../utils/oklch-helpers";
import { ChromaSlider } from "./chroma-slider";
import { LockableLabel } from "./lockable-label";
import type { ThemeVariableKey } from "../constants";

interface AccentColorSelectorProps {
  hue: number;
  chroma: number;
  lightness: number;
  onHueChange: (hue: number) => void;
  onChromaChange: (chroma: number) => void;
  onLightnessChange: (lightness: number) => void;
  lockedVariables: ThemeVariableKey[];
  onToggleLock: (key: ThemeVariableKey) => void;
}

export function AccentColorSelector({
  hue,
  chroma,
  lightness,
  onHueChange,
  onChromaChange,
  onLightnessChange,
  lockedVariables,
  onToggleLock,
}: AccentColorSelectorProps) {
  const L = (lightness * 100).toFixed(0);

  const hueGradient = `linear-gradient(to right, oklch(${L}% ${chroma} 0), oklch(${L}% ${chroma} 60), oklch(${L}% ${chroma} 120), oklch(${L}% ${chroma} 180), oklch(${L}% ${chroma} 240), oklch(${L}% ${chroma} 300), oklch(${L}% ${chroma} 360))`;
  const chromaGradient = `linear-gradient(to right, oklch(${L}% 0 ${hue}), oklch(${L}% 0.2 ${hue}), oklch(${L}% 0.4 ${hue}))`;
  const lightnessGradient = `linear-gradient(to right, oklch(20% ${chroma} ${hue}), oklch(55% ${chroma} ${hue}), oklch(95% ${chroma} ${hue}))`;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div
          className="size-8 shrink-0 rounded-lg border border-border shadow-surface"
          style={{
            background: toOklchCSS({ l: lightness, c: chroma, h: hue }),
          }}
        />
        <div>
          <label className="text-xs font-medium text-muted-foreground">
            Accent Color
          </label>
          <p className="font-mono text-[11px] text-muted-foreground">
            oklch({(lightness * 100).toFixed(1)}% {chroma.toFixed(3)}{" "}
            {hue.toFixed(1)})
          </p>
        </div>
      </div>

      {/* Hue slider */}
      <div className="space-y-1.5">
        <LockableLabel
          label="Hue"
          variableKey="hue"
          lockedVariables={lockedVariables}
          onToggle={onToggleLock}
          value={`${hue.toFixed(0)}°`}
        />
        <ChromaSlider
          min={0}
          max={360}
          step={1}
          value={hue}
          onChange={onHueChange}
          gradient={hueGradient}
          label="Hue"
          formatValue={(v) => `${v.toFixed(0)}°`}
        />
      </div>

      {/* Chroma slider */}
      <div className="space-y-1.5">
        <LockableLabel
          label="Chroma"
          variableKey="chroma"
          lockedVariables={lockedVariables}
          onToggle={onToggleLock}
          value={chroma.toFixed(3)}
        />
        <ChromaSlider
          min={0}
          max={0.4}
          step={0.001}
          value={chroma}
          onChange={onChromaChange}
          gradient={chromaGradient}
          label="Chroma"
          formatValue={(v) => v.toFixed(3)}
        />
      </div>

      {/* Lightness slider */}
      <div className="space-y-1.5">
        <LockableLabel
          label="Lightness"
          variableKey="lightness"
          lockedVariables={lockedVariables}
          onToggle={onToggleLock}
          value={`${(lightness * 100).toFixed(0)}%`}
        />
        <ChromaSlider
          min={20}
          max={95}
          step={0.5}
          value={lightness * 100}
          onChange={(v) => onLightnessChange(v / 100)}
          gradient={lightnessGradient}
          label="Lightness"
          formatValue={(v) => `${v.toFixed(0)}%`}
        />
      </div>
    </div>
  );
}
