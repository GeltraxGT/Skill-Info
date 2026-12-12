"use client";

import { Meter as MeterPrimitive } from "@base-ui/react/meter";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../lib/utils";

const meterTrackVariants = cva("relative w-full overflow-hidden rounded-full", {
  variants: {
    color: {
      default: "bg-primary/20",
      success: "bg-success/20",
      warning: "bg-warning/20",
      destructive: "bg-destructive/20",
      info: "bg-info/20",
    },
    size: {
      sm: "h-1",
      md: "h-2",
      lg: "h-3",
      xl: "h-4",
    },
  },
  defaultVariants: {
    color: "default",
    size: "md",
  },
});

const meterIndicatorVariants = cva(
  "h-full rounded-full transition-[width,background-color] duration-250 ease-smooth motion-reduce:transition-none",
  {
    variants: {
      color: {
        default: "bg-primary",
        success: "bg-success",
        warning: "bg-warning",
        destructive: "bg-destructive",
        info: "bg-info",
      },
    },
    defaultVariants: {
      color: "default",
    },
  },
);

function Meter({ className, ...props }: MeterPrimitive.Root.Props) {
  return (
    <MeterPrimitive.Root
      data-slot="meter"
      className={cn("relative w-full", className)}
      {...props}
    />
  );
}

function MeterTrack({
  className,
  color,
  size,
  ...props
}: MeterPrimitive.Track.Props & VariantProps<typeof meterTrackVariants>) {
  return (
    <MeterPrimitive.Track
      data-slot="meter-track"
      className={cn(meterTrackVariants({ color, size }), className)}
      {...props}
    />
  );
}

function MeterIndicator({
  className,
  color,
  ...props
}: MeterPrimitive.Indicator.Props &
  VariantProps<typeof meterIndicatorVariants>) {
  return (
    <MeterPrimitive.Indicator
      data-slot="meter-indicator"
      className={cn(meterIndicatorVariants({ color }), className)}
      {...props}
    />
  );
}

function MeterLabel({ className, ...props }: MeterPrimitive.Label.Props) {
  return (
    <MeterPrimitive.Label
      data-slot="meter-label"
      className={cn("text-sm font-medium leading-none", className)}
      {...props}
    />
  );
}

function MeterValue({ className, ...props }: MeterPrimitive.Value.Props) {
  return (
    <MeterPrimitive.Value
      data-slot="meter-value"
      className={cn("text-sm tabular-nums text-muted-foreground", className)}
      {...props}
    />
  );
}

export {
  Meter,
  MeterTrack,
  MeterIndicator,
  MeterLabel,
  MeterValue,
  meterIndicatorVariants,
  meterTrackVariants,
};

export type MeterProps = React.ComponentProps<typeof Meter>;
export type MeterTrackProps = React.ComponentProps<typeof MeterTrack>;
export type MeterIndicatorProps = React.ComponentProps<typeof MeterIndicator>;
