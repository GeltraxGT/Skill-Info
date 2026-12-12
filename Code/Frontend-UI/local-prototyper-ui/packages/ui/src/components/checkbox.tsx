"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";

import { cn } from "../lib/utils";

function Checkbox({
  className,
  children,
  ...props
}: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "group flex gap-3 items-center text-sm font-medium leading-none peer select-none no-highlight outline-none",
        "data-disabled:status-disabled",
        className,
      )}
      {...props}
    >
      {children}
    </CheckboxPrimitive.Root>
  );
}

function CheckboxControl({
  className,
  children,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="checkbox-control"
      className={cn(
        "size-4 shrink-0 rounded-md flex items-center justify-center overflow-hidden relative",
        /* Border & Background */
        "border border-field-border bg-field-background shadow-field",
        /* Transition */
        "transition-[color,background-color,border-color,box-shadow,transform] duration-200 ease-smooth",
        "motion-reduce:transition-none",
        /* Focus */
        "group-focus-visible:focus-ring",
        /* Hover (unchecked) */
        "hover-only:group-hover:border-field-border-hover",
        /* Press */
        "motion-safe:group-active:scale-[0.95]",
        /* Checked */
        "group-data-checked:bg-primary group-data-checked:border-transparent group-data-checked:text-primary-foreground",
        "hover-only:group-hover:group-data-checked:bg-primary-hover",
        /* Indeterminate */
        "group-data-indeterminate:bg-primary group-data-indeterminate:border-transparent group-data-indeterminate:text-primary-foreground",
        /* Invalid (unchecked) */
        "group-data-[invalid]:border-field-border-invalid",
        /* Invalid (checked) */
        "group-data-[invalid]:group-data-checked:bg-destructive group-data-[invalid]:group-data-checked:text-destructive-foreground",
        /* Disabled — handled by root Checkbox's status-disabled */
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

function CheckboxIndicator({
  className,
  children,
  ...props
}: Omit<CheckboxPrimitive.Indicator.Props, "children"> & {
  children?: React.ReactNode;
}) {
  return (
    <CheckboxPrimitive.Indicator
      data-slot="checkbox-indicator"
      className={cn(
        "flex items-center justify-center group-data-checked:[--check-offset:44]",
        className,
      )}
      keepMounted
      aria-hidden="true"
      {...props}
    >
      {children ?? (
        <>
          <svg
            className="size-3 group-data-indeterminate:hidden motion-safe:[transition:stroke-dashoffset_200ms_linear_50ms]"
            fill="none"
            stroke="currentColor"
            strokeDasharray={22}
            strokeDashoffset="var(--check-offset, 66)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={3}
            viewBox="0 0 17 18"
          >
            <polyline points="1 9 7 14 15 4" />
          </svg>
          <svg
            className="size-3 hidden group-data-indeterminate:block motion-safe:[transition:opacity_200ms_linear_50ms]"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth={3}
            viewBox="0 0 24 24"
          >
            <line x1="21" x2="3" y1="12" y2="12" />
          </svg>
        </>
      )}
    </CheckboxPrimitive.Indicator>
  );
}

export { Checkbox, CheckboxControl, CheckboxIndicator };

export type CheckboxProps = React.ComponentProps<typeof Checkbox>;
