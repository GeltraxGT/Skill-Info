"use client";

import React from "react";
import { Slider as SliderPrimitive } from "@base-ui/react/slider";

import { cn } from "../lib/utils";

/* ---------------------------------------------------------------------------
 * Internal context — passes slider values to SliderTrack for fill-edge coloring
 * (mirrors HeroUI's data-fill-start / data-fill-end approach)
 * -------------------------------------------------------------------------*/

type SliderContextValue = { values: number[]; min: number; max: number };

const SliderCtx = React.createContext<SliderContextValue>({
  values: [],
  min: 0,
  max: 100,
});

/* ---------------------------------------------------------------------------
 * Slider (Root)
 * -------------------------------------------------------------------------*/

function Slider({
  className,
  defaultValue,
  value: controlledValue,
  min = 0,
  max = 100,
  onValueChange,
  ...props
}: SliderPrimitive.Root.Props) {
  const toArr = (
    v: number | readonly number[] | undefined,
  ): number[] | undefined =>
    v === undefined ? undefined : Array.isArray(v) ? [...v] : [v as number];

  const [internal, setInternal] = React.useState<number[]>(
    () => toArr(controlledValue) ?? toArr(defaultValue) ?? [min],
  );

  const values = toArr(controlledValue) ?? internal;

  const handleValueChange = React.useCallback(
    (val: any, details: any) => {
      setInternal(Array.isArray(val) ? [...val] : [val]);
      onValueChange?.(val, details);
    },
    [onValueChange],
  );

  return (
    <SliderCtx value={{ values, min, max }}>
      <SliderPrimitive.Root
        data-slot="slider"
        defaultValue={defaultValue}
        value={controlledValue}
        min={min}
        max={max}
        onValueChange={handleValueChange}
        className={cn(
          "grid w-full gap-2",
          "data-[orientation=horizontal]:grid-cols-[1fr_auto] data-[orientation=horizontal]:[grid-template-areas:'label_output'_'track_track']",
          "data-[orientation=vertical]:[grid-template-areas:'output'_'track'_'label'] data-[orientation=vertical]:grid-rows-[auto_1fr_auto]",
          className,
        )}
        {...props}
      />
    </SliderCtx>
  );
}

/* ---------------------------------------------------------------------------
 * SliderControl
 * -------------------------------------------------------------------------*/

function SliderControl({ className, ...props }: SliderPrimitive.Control.Props) {
  return (
    <SliderPrimitive.Control
      data-slot="slider-control"
      className={cn(
        "relative flex touch-none select-none items-center [grid-area:track]",
        "data-[orientation=horizontal]:w-full",
        "data-[orientation=vertical]:h-full data-[orientation=vertical]:flex-col",
        className,
      )}
      {...props}
    />
  );
}

/* ---------------------------------------------------------------------------
 * SliderTrack
 *
 * Uses the HeroUI transparent-border technique:
 * - Transparent borders = half the thumb width, creating visual padding
 * - data-fill-start / data-fill-end color the borders to extend the fill
 *   to the visual edge of the track when the value reaches min/max
 * -------------------------------------------------------------------------*/

function SliderTrack({ className, ...props }: SliderPrimitive.Track.Props) {
  const { values, min, max } = React.useContext(SliderCtx);

  const singleThumb = values.length <= 1;
  const startPct = singleThumb ? 0 : (values[0] - min) / (max - min);
  const endPct =
    values.length > 0 ? (values[values.length - 1] - min) / (max - min) : 0;
  const hasFill = endPct - startPct > 0;

  const fillStart = singleThumb ? hasFill : startPct <= 0;
  const fillEnd = endPct >= 1;

  return (
    <SliderPrimitive.Track
      data-slot="slider-track"
      data-fill-start={fillStart || undefined}
      data-fill-end={fillEnd || undefined}
      className={cn(
        "relative grow rounded-full bg-primary/20 shadow-inset-track",
        /* Horizontal — border = half thumb width (0.75rem = 12px) */
        "data-[orientation=horizontal]:h-5 data-[orientation=horizontal]:w-full",
        "data-[orientation=horizontal]:border-x-[0.75rem] data-[orientation=horizontal]:border-x-transparent",
        "data-[orientation=horizontal]:data-[fill-start]:border-s-primary",
        "data-[orientation=horizontal]:data-[fill-end]:border-e-primary",
        /* Vertical — border = half thumb height */
        "data-[orientation=vertical]:h-full data-[orientation=vertical]:w-5",
        "data-[orientation=vertical]:border-y-[0.75rem] data-[orientation=vertical]:border-y-transparent",
        "data-[orientation=vertical]:data-[fill-start]:border-b-primary",
        "data-[orientation=vertical]:data-[fill-end]:border-t-primary",
        /* Disabled */
        "data-disabled:status-disabled",
        className,
      )}
      {...props}
    />
  );
}

/* ---------------------------------------------------------------------------
 * SliderIndicator (fill)
 * -------------------------------------------------------------------------*/

function SliderIndicator({
  className,
  ...props
}: SliderPrimitive.Indicator.Props) {
  return (
    <SliderPrimitive.Indicator
      data-slot="slider-indicator"
      className={cn(
        "bg-primary",
        "data-[orientation=horizontal]:h-full",
        "data-[orientation=vertical]:w-full data-[orientation=vertical]:absolute data-[orientation=vertical]:bottom-0",
        className,
      )}
      {...props}
    />
  );
}

/* ---------------------------------------------------------------------------
 * SliderThumb
 *
 * Outer container is bg-primary (blends with indicator).
 * Inner ::after pill is the white knob.
 * -------------------------------------------------------------------------*/

function SliderThumb({ className, ...props }: SliderPrimitive.Thumb.Props) {
  return (
    <SliderPrimitive.Thumb
      data-slot="slider-thumb"
      className={cn(
        "flex items-center justify-center rounded-full bg-primary",
        "cursor-grab data-dragging:cursor-grabbing data-disabled:cursor-default data-disabled:status-disabled",
        /* Dimensions — match track height exactly, explicit width */
        "h-5 w-6",
        "data-[orientation=vertical]:h-6 data-[orientation=vertical]:w-5",
        /* Inner white knob via ::after */
        "after:relative after:z-10 after:block after:rounded-full after:bg-background after:shadow-field",
        "data-[orientation=horizontal]:after:h-3 data-[orientation=horizontal]:after:w-4",
        "data-[orientation=vertical]:after:h-4 data-[orientation=vertical]:after:w-3",
        /* Drag animation */
        "data-dragging:[&::after]:scale-[0.9] motion-reduce:[&::after]:scale-100",
        /* Hover halo */
        "hover-only:hover:shadow-[0_0_0_5px_var(--color-primary-soft)]",
        /* Focus */
        "focus-visible:focus-ring focus-visible:z-10",
        /* Transitions */
        "transition-[background-color,transform,box-shadow] duration-250 ease-smooth",
        "[&::after]:transition-transform [&::after]:duration-250 [&::after]:ease-out-fluid",
        "motion-reduce:transition-none [&::after]:motion-reduce:transition-none",
        /* Touch */
        "no-highlight",
        className,
      )}
      {...props}
    />
  );
}

/* ---------------------------------------------------------------------------
 * SliderOutput (value display)
 * -------------------------------------------------------------------------*/

function SliderOutput({ className, ...props }: SliderPrimitive.Value.Props) {
  return (
    <SliderPrimitive.Value
      data-slot="slider-output"
      className={cn(
        "text-sm font-medium tabular-nums [grid-area:output]",
        className,
      )}
      {...props}
    />
  );
}

export {
  Slider,
  SliderControl,
  SliderTrack,
  SliderIndicator,
  SliderThumb,
  SliderOutput,
};

export type SliderProps = React.ComponentProps<typeof Slider>;
export type SliderTrackProps = React.ComponentProps<typeof SliderTrack>;
export type SliderThumbProps = React.ComponentProps<typeof SliderThumb>;
