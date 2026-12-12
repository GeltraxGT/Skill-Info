"use client";

import React from "react";
import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../lib/utils";

/* ---------------------------------------------------------------------------
 * Internal context — passes size from Switch root to sub-components
 * -------------------------------------------------------------------------*/

type SwitchSize = "sm" | "md" | "lg";

type SwitchContextValue = { size: SwitchSize };

const SwitchCtx = React.createContext<SwitchContextValue>({ size: "md" });

/* ---------------------------------------------------------------------------
 * CVA — track sizing variants
 * -------------------------------------------------------------------------*/

const switchVariants = cva(
  [
    "peer inline-flex shrink-0 cursor-pointer items-center overflow-hidden rounded-full",
    "bg-surface-tertiary",
    "group-data-checked:bg-primary",
    "hover-only:group-hover:group-data-unchecked:bg-accent-hover",
    "hover-only:group-hover:group-data-checked:bg-primary-hover",
    "group-focus-visible:focus-ring",
    "group-data-readonly:cursor-default",
    "motion-safe:active:scale-[0.97]",
    "transition-[color,background-color,box-shadow,opacity] duration-250 ease-smooth",
    "motion-reduce:transition-none",
    "shadow-field",
  ],
  {
    variants: {
      size: {
        sm: "h-[18px] w-8",
        md: "h-[22px] w-10",
        lg: "h-[26px] w-12",
      },
    },
    defaultVariants: { size: "md" },
  },
);

/* ---------------------------------------------------------------------------
 * Switch (Root)
 * -------------------------------------------------------------------------*/

function Switch({
  className,
  children,
  size = "md",
  ...props
}: SwitchPrimitive.Root.Props & { size?: SwitchSize }) {
  return (
    <SwitchCtx value={{ size }}>
      <SwitchPrimitive.Root
        data-slot="switch"
        className={cn(
          "group inline-flex items-center gap-2 select-none no-highlight",
          "text-sm font-medium leading-none",
          "data-disabled:status-disabled",
          className,
        )}
        {...props}
      >
        {children}
      </SwitchPrimitive.Root>
    </SwitchCtx>
  );
}

/* ---------------------------------------------------------------------------
 * SwitchTrack
 * -------------------------------------------------------------------------*/

function SwitchTrack({
  className,
  size: sizeProp,
  children,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof switchVariants>) {
  const { size: ctxSize } = React.useContext(SwitchCtx);
  const size = sizeProp ?? ctxSize;

  return (
    <div
      data-slot="switch-track"
      className={cn(switchVariants({ size }), className)}
      {...props}
    >
      {children}
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * SwitchThumb
 *
 * Rounded rectangle (pill) thumb, wider than tall for a premium feel.
 * Positioned via margin-inline-start for RTL support.
 *
 * Size dimensions:
 *   sm: 14×20px (h-3.5 w-5)  — checked ms-[10px]
 *   md: 18×24px (h-[18px] w-6) — checked ms-[14px]
 *   lg: 22×28px (h-[22px] w-7) — checked ms-[18px]
 * -------------------------------------------------------------------------*/

const thumbSizeClasses: Record<SwitchSize, string> = {
  sm: "h-3.5 w-5 ms-0.5 group-data-checked:ms-[10px]",
  md: "h-[18px] w-6 ms-0.5 group-data-checked:ms-[14px]",
  lg: "h-[22px] w-7 ms-0.5 group-data-checked:ms-[18px]",
};

function SwitchThumb({
  className,
  children,
  ...props
}: SwitchPrimitive.Thumb.Props) {
  const { size } = React.useContext(SwitchCtx);

  return (
    <SwitchPrimitive.Thumb
      data-slot="switch-thumb"
      className={cn(
        "pointer-events-none block rounded-full bg-background shadow-field",
        thumbSizeClasses[size],
        /* Transition */
        "transition-[margin-inline-start,background-color] duration-250 ease-out-fluid",
        /* Motion Reduce */
        "motion-reduce:transition-none",
        className,
      )}
      {...props}
    >
      {children}
    </SwitchPrimitive.Thumb>
  );
}

/* ---------------------------------------------------------------------------
 * SwitchIcon — presentational wrapper for icons inside the thumb
 * -------------------------------------------------------------------------*/

const iconSizeClasses: Record<SwitchSize, string> = {
  sm: "[&_svg]:size-2.5",
  md: "[&_svg]:size-3",
  lg: "[&_svg]:size-3.5",
};

function SwitchIcon({ className, ...props }: React.ComponentProps<"span">) {
  const { size } = React.useContext(SwitchCtx);

  return (
    <span
      data-slot="switch-icon"
      aria-hidden="true"
      className={cn(
        "flex items-center justify-center size-full",
        iconSizeClasses[size],
        className,
      )}
      {...props}
    />
  );
}

export { Switch, SwitchTrack, SwitchThumb, SwitchIcon, switchVariants };

export type SwitchProps = React.ComponentProps<typeof Switch>;
export type SwitchTrackProps = React.ComponentProps<typeof SwitchTrack>;
export type SwitchThumbProps = React.ComponentProps<typeof SwitchThumb>;
