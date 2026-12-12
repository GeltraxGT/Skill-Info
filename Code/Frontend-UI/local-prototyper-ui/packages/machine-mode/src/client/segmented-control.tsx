"use client";

import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { cva, type VariantProps } from "class-variance-authority";

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const segmentedControlVariants = cva(
  "inline-flex items-center rounded-full bg-machine-panel p-1",
  {
    variants: {
      size: {
        sm: "h-8 text-xs",
        md: "h-9 text-sm",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

function SegmentedControl({
  className,
  size,
  ...props
}: RadioGroupPrimitive.Props & VariantProps<typeof segmentedControlVariants>) {
  return (
    <RadioGroupPrimitive
      data-slot="segmented-control"
      className={cn(
        segmentedControlVariants({ size }),
        typeof className === "function" ? undefined : className,
      )}
      {...props}
    />
  );
}

function SegmentedControlItem({
  className,
  children,
  ...props
}: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      data-slot="segmented-control-item"
      className={cn(
        "group relative inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 font-medium select-none no-highlight",
        "text-machine-fg-subtle",
        "data-checked:bg-machine-inverse data-checked:text-machine-inverse-fg",
        "hover-only:hover:text-machine-fg",
        "focus-visible:focus-ring",
        "motion-safe:active:scale-[0.97]",
        "transition-[color,background-color,box-shadow,opacity,transform] duration-150 ease-smooth",
        "motion-reduce:transition-none",
        typeof className === "function" ? undefined : className,
      )}
      {...props}
    >
      <RadioPrimitive.Indicator
        data-slot="segmented-control-indicator"
        className="flex items-center justify-center"
        keepMounted
      >
        <span className="size-1.5 scale-0 rounded-full bg-current transition-transform duration-150 ease-out-fluid group-data-checked:scale-100 motion-reduce:transition-none" />
      </RadioPrimitive.Indicator>
      {children}
    </RadioPrimitive.Root>
  );
}

export { SegmentedControl, SegmentedControlItem, segmentedControlVariants };
