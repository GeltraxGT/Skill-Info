"use client";

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../lib/utils";

const toggleVariants = cva(
  [
    "inline-flex items-center justify-center rounded-md text-sm font-medium transform-gpu transition-[color,background-color,border-color,box-shadow,opacity,transform] duration-150 ease-smooth",
    "motion-safe:active:scale-[0.97]",
    "motion-reduce:transition-none",
    "no-highlight",
    "focus-visible:focus-ring",
    "disabled:status-disabled",
    "hover-only:bg-muted hover-only:text-muted-foreground",
    "aria-pressed:bg-primary-soft aria-pressed:text-primary",
    "hover-only:aria-pressed:bg-primary-soft-hover hover-only:aria-pressed:text-primary",
    "[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
    "group/toggle",
  ],
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline:
          "border border-field-border bg-transparent shadow-field hover-only:bg-accent hover-only:text-accent-foreground aria-pressed:shadow-none aria-pressed:border-transparent",
      },
      size: {
        default: "h-9 px-3",
        sm: "h-8 px-2",
        lg: "h-10 px-3",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Toggle({
  className,
  variant = "default",
  size = "default",
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Toggle, toggleVariants };

export type ToggleProps = React.ComponentProps<typeof Toggle>;
