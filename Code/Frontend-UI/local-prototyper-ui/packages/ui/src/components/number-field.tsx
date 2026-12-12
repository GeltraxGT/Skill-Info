"use client";

import * as React from "react";
import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field";
import { cva, type VariantProps } from "class-variance-authority";
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";

import { cn } from "../lib/utils";

function NumberField({ className, ...props }: NumberFieldPrimitive.Root.Props) {
  return (
    <NumberFieldPrimitive.Root
      data-slot="number-field"
      className={cn("group flex flex-col gap-2", className)}
      {...props}
    />
  );
}

const numberFieldGroupVariants = cva(
  [
    "border-field-border bg-field-background rounded-md border shadow-field focus-within:focus-field-ring relative flex w-full items-center overflow-hidden",
    "hover-only:hover:border-field-border-hover focus-within:border-field-border-hover",
    "data-invalid:border-field-border-invalid data-invalid:focus-within:invalid-field-ring",
    "transition-[color,background-color,border-color,box-shadow,opacity] duration-150 ease-smooth",
    "motion-reduce:transition-none",
    "data-disabled:status-disabled",
  ],
  {
    variants: {
      size: {
        sm: "h-8",
        default: "h-9",
        lg: "h-10",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

function NumberFieldGroup({
  className,
  size,
  ...props
}: NumberFieldPrimitive.Group.Props &
  VariantProps<typeof numberFieldGroupVariants>) {
  return (
    <NumberFieldPrimitive.Group
      data-slot="number-field-group"
      className={cn(numberFieldGroupVariants({ size }), className)}
      {...props}
    />
  );
}

function NumberFieldInput({
  className,
  ...props
}: NumberFieldPrimitive.Input.Props) {
  return (
    <NumberFieldPrimitive.Input
      data-slot="number-field-input"
      className={cn(
        "tabular-nums w-fit min-w-0 flex-1 bg-transparent pr-10 pl-2.5 py-1 text-base outline-none md:text-sm placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden",
        className,
      )}
      {...props}
    />
  );
}

function NumberFieldIncrement({
  className,
  children,
  ...props
}: NumberFieldPrimitive.Increment.Props) {
  return (
    <NumberFieldPrimitive.Increment
      data-slot="number-field-increment"
      className={cn(
        "no-highlight flex h-1/2 min-w-8 items-center justify-center rounded-none text-muted-foreground",
        "transition-[color,background-color,border-color,box-shadow,opacity] duration-150 ease-smooth",
        "hover-only:hover:bg-surface-secondary hover-only:hover:text-accent-foreground",
        "focus-visible:focus-field-ring",
        "data-disabled:status-disabled",
        "motion-reduce:transition-none",
        "motion-safe:active:scale-[0.95] active:bg-foreground/10",
        className,
      )}
      {...props}
    >
      {children ?? <ChevronUpIcon aria-hidden className="size-4" />}
    </NumberFieldPrimitive.Increment>
  );
}

function NumberFieldDecrement({
  className,
  children,
  ...props
}: NumberFieldPrimitive.Decrement.Props) {
  return (
    <NumberFieldPrimitive.Decrement
      data-slot="number-field-decrement"
      className={cn(
        "no-highlight flex h-1/2 min-w-8 items-center justify-center rounded-none text-muted-foreground",
        "transition-[color,background-color,border-color,box-shadow,opacity] duration-150 ease-smooth",
        "hover-only:hover:bg-surface-secondary hover-only:hover:text-accent-foreground",
        "focus-visible:focus-field-ring",
        "data-disabled:status-disabled",
        "motion-reduce:transition-none",
        "motion-safe:active:scale-[0.95] active:bg-foreground/10",
        className,
      )}
      {...props}
    >
      {children ?? <ChevronDownIcon aria-hidden className="size-4" />}
    </NumberFieldPrimitive.Decrement>
  );
}

function NumberFieldSteppers({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="number-field-steppers"
      className={cn(
        "absolute right-0 flex h-full flex-col border-l border-field-border",
        className,
      )}
      {...props}
    >
      <NumberFieldIncrement />
      <div className="border-b border-field-border/50" />
      <NumberFieldDecrement />
    </div>
  );
}

function NumberFieldScrubArea({
  className,
  ...props
}: NumberFieldPrimitive.ScrubArea.Props) {
  return (
    <NumberFieldPrimitive.ScrubArea
      data-slot="number-field-scrub-area"
      className={cn("cursor-ew-resize touch-none", className)}
      {...props}
    />
  );
}

function NumberFieldScrubAreaCursor({
  className,
  ...props
}: NumberFieldPrimitive.ScrubAreaCursor.Props) {
  return (
    <NumberFieldPrimitive.ScrubAreaCursor
      data-slot="number-field-scrub-area-cursor"
      className={cn("pointer-events-none", className)}
      {...props}
    />
  );
}

export {
  NumberField,
  NumberFieldGroup,
  numberFieldGroupVariants,
  NumberFieldInput,
  NumberFieldIncrement,
  NumberFieldDecrement,
  NumberFieldSteppers,
  NumberFieldScrubArea,
  NumberFieldScrubAreaCursor,
};

export type NumberFieldProps = React.ComponentProps<typeof NumberField>;
export type NumberFieldGroupProps = React.ComponentProps<
  typeof NumberFieldGroup
>;
export type NumberFieldInputProps = React.ComponentProps<
  typeof NumberFieldInput
>;
