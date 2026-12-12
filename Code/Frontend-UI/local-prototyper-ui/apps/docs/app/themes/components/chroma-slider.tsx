"use client";

import { useCallback, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface ChromaSliderProps {
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
  gradient: string;
  label: string;
  className?: string;
  formatValue?: (value: number) => string;
}

function clamp(val: number, min: number, max: number) {
  return Math.min(Math.max(val, min), max);
}

function round(val: number, step: number) {
  const inv = 1 / step;
  return Math.round(val * inv) / inv;
}

export function ChromaSlider({
  min,
  max,
  step,
  value,
  onChange,
  gradient,
  label,
  className,
  formatValue,
}: ChromaSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const pct = ((value - min) / (max - min)) * 100;

  const computeValue = useCallback(
    (clientX: number) => {
      const track = trackRef.current;
      if (!track) return value;
      const rect = track.getBoundingClientRect();
      const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
      return round(min + ratio * (max - min), step);
    },
    [min, max, step, value],
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      e.preventDefault();
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
      setIsDragging(true);
      onChange(computeValue(e.clientX));
    },
    [computeValue, onChange],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!isDragging) return;
      onChange(computeValue(e.clientX));
    },
    [isDragging, computeValue, onChange],
  );

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      let newValue = value;
      const fineStep = step;
      const coarseStep = (max - min) / 20;

      switch (e.key) {
        case "ArrowRight":
        case "ArrowUp":
          e.preventDefault();
          newValue = value + (e.shiftKey ? fineStep : coarseStep);
          break;
        case "ArrowLeft":
        case "ArrowDown":
          e.preventDefault();
          newValue = value - (e.shiftKey ? fineStep : coarseStep);
          break;
        case "Home":
          e.preventDefault();
          newValue = min;
          break;
        case "End":
          e.preventDefault();
          newValue = max;
          break;
        default:
          return;
      }
      onChange(round(clamp(newValue, min, max), step));
    },
    [value, min, max, step, onChange],
  );

  return (
    <div
      ref={trackRef}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      className={cn(
        "group relative h-6 w-full cursor-pointer rounded-full touch-none select-none focus-visible:focus-ring",
        className,
      )}
      style={{ background: gradient }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onKeyDown={handleKeyDown}
    >
      {/* Value tooltip */}
      {formatValue && (
        <div
          className={cn(
            "pointer-events-none absolute -top-8 -translate-x-1/2 rounded-md bg-foreground/90 px-1.5 py-0.5 text-[10px] font-mono tabular-nums text-background shadow-surface",
            "transition-opacity duration-100 ease-smooth motion-reduce:transition-none",
            isDragging ? "opacity-100" : "opacity-0",
          )}
          style={{ left: `${pct}%` }}
        >
          {formatValue(value)}
        </div>
      )}

      {/* Thumb */}
      <div
        className={cn(
          "pointer-events-none absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-white shadow-md",
          "transition-[transform,box-shadow] duration-150 ease-smooth motion-reduce:transition-none",
          isDragging
            ? "shadow-lg scale-110"
            : "hover-only:group-hover:shadow-md hover-only:group-hover:scale-105",
        )}
        style={{ left: `${pct}%` }}
      >
        {/* Inner dot showing current color */}
        <div
          className="absolute inset-[3px] rounded-full"
          style={{
            background: `oklch(${pct > 50 ? "40%" : "70%"} 0 0 / 0.15)`,
          }}
        />
      </div>
    </div>
  );
}
