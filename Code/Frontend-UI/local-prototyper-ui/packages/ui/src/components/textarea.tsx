"use client";

import * as React from "react";

import { cn } from "../lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "border-field-border bg-field-background rounded-md border px-3 py-2 text-base shadow-field md:text-sm placeholder:text-muted-foreground flex field-sizing-content min-h-16 w-full outline-none",
        "hover-only:hover:border-field-border-hover",
        "focus-visible:border-field-border-focus focus-visible:focus-field-ring",
        "aria-invalid:border-field-border-invalid aria-invalid:ring-1 aria-invalid:ring-destructive/30 aria-invalid:focus-visible:invalid-field-ring aria-invalid:focus-visible:ring-0",
        "disabled:status-disabled",
        "transition-[color,background-color,border-color,box-shadow,opacity] duration-150 ease-smooth",
        "motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };

export type TextareaProps = React.ComponentProps<typeof Textarea>;
