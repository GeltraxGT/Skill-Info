"use client";

import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { cn } from "../lib/utils";

function RadioGroup({ className, ...props }: RadioGroupPrimitive.Props) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      className={cn(
        "flex flex-col gap-2",
        "data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:gap-4",
        className,
      )}
      {...props}
    />
  );
}

function RadioGroupItem({ className, ...props }: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(
        "group relative flex aspect-square size-4 shrink-0 cursor-pointer items-center justify-center rounded-full border border-field-border bg-field-background text-primary shadow-field select-none no-highlight",
        "data-checked:bg-primary data-checked:text-primary-foreground data-checked:border-transparent",
        /* Hover */
        "hover-only:hover:border-field-border-hover",
        /* Focus Visible */
        "focus-visible:focus-ring",
        /* Disabled */
        "data-disabled:status-disabled",
        /* Invalid */
        "data-[invalid]:border-field-border-invalid",
        "data-[invalid]:data-checked:bg-destructive data-[invalid]:data-checked:border-transparent",
        /* Press */
        "motion-safe:active:scale-[0.95]",
        /* Transition */
        "transition-[color,background-color,border-color,box-shadow,opacity,transform] duration-150 ease-smooth",
        /* Motion Reduce */
        "motion-reduce:transition-none",
        className,
      )}
      {...props}
    >
      <RadioPrimitive.Indicator
        data-slot="radio-group-indicator"
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center"
        keepMounted
      >
        <span className="size-2 scale-0 rounded-full bg-primary-foreground transition-transform duration-150 ease-out-fluid group-data-checked:scale-100 motion-reduce:transition-none" />
      </RadioPrimitive.Indicator>
    </RadioPrimitive.Root>
  );
}

export { RadioGroup, RadioGroupItem };

export type RadioGroupProps = React.ComponentProps<typeof RadioGroup>;
export type RadioGroupItemProps = React.ComponentProps<typeof RadioGroupItem>;
