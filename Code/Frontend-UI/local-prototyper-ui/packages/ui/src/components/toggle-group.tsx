"use client";

import * as React from "react";
import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import { type VariantProps } from "class-variance-authority";

import { cn } from "../lib/utils";
import { toggleVariants } from "./toggle";

const ToggleGroupContext = React.createContext<
  VariantProps<typeof toggleVariants> & {
    spacing?: number;
    orientation?: "horizontal" | "vertical";
  }
>({
  size: "default",
  variant: "default",
  spacing: 0,
  orientation: "horizontal",
});

function ToggleGroup({
  className,
  variant,
  size,
  spacing = 0,
  orientation = "horizontal",
  children,
  ...props
}: ToggleGroupPrimitive.Props &
  VariantProps<typeof toggleVariants> & {
    spacing?: number;
    orientation?: "horizontal" | "vertical";
  }) {
  return (
    <ToggleGroupPrimitive
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      data-orientation={orientation}
      style={{ "--gap": spacing } as React.CSSProperties}
      className={cn(
        /* Base */
        "group/toggle-group flex w-fit flex-row items-center rounded-md data-vertical:flex-col data-vertical:items-stretch",
        /* Spaced: gap from CSS var */
        "gap-[--spacing(var(--gap))]",
        /* Flush (spacing=0): container treatment à la Base UI */
        "data-[spacing=0]:gap-px data-[spacing=0]:p-0.5 data-[spacing=0]:bg-surface-secondary",
        /* Flush + outline: add border & shadow to container */
        "data-[spacing=0]:data-[variant=outline]:border data-[spacing=0]:data-[variant=outline]:border-field-border data-[spacing=0]:data-[variant=outline]:shadow-field",
        className,
      )}
      {...props}
    >
      <ToggleGroupContext.Provider
        value={{ variant, size, spacing, orientation }}
      >
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive>
  );
}

function ToggleGroupItem({
  className,
  children,
  variant = "default",
  size = "default",
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  const context = React.useContext(ToggleGroupContext);

  return (
    <TogglePrimitive
      data-slot="toggle-group-item"
      data-variant={context.variant || variant}
      data-size={context.size || size}
      data-spacing={context.spacing}
      className={cn(
        /* Flush (spacing=0): strip item chrome, small inner radius */
        "group-data-[spacing=0]/toggle-group:rounded-sm group-data-[spacing=0]/toggle-group:border-0 group-data-[spacing=0]/toggle-group:shadow-none group-data-[spacing=0]/toggle-group:px-2",
        /* Flush: disable press scale (items are tightly packed) */
        "group-data-[spacing=0]/toggle-group:motion-safe:active:!scale-100",
        "shrink-0 focus:z-10 focus-visible:z-10",
        toggleVariants({
          variant: context.variant || variant,
          size: context.size || size,
        }),
        className,
      )}
      {...props}
    >
      {children}
    </TogglePrimitive>
  );
}

export { ToggleGroup, ToggleGroupItem };

export type ToggleGroupProps = React.ComponentProps<typeof ToggleGroup>;
export type ToggleGroupItemProps = React.ComponentProps<typeof ToggleGroupItem>;
