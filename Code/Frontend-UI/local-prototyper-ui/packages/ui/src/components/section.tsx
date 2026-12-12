"use client";

import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../lib/utils";

const sectionVariants = cva("w-full", {
  variants: {
    background: {
      none: "",
      default: "bg-background",
      surface: "bg-surface",
      "surface-secondary": "bg-surface-secondary",
      "surface-tertiary": "bg-surface-tertiary",
      muted: "bg-muted",
      primary: "bg-primary text-primary-foreground",
    },
    padding: {
      none: "",
      sm: "py-6",
      md: "py-10",
      lg: "py-16",
      xl: "py-24",
    },
  },
  defaultVariants: {
    background: "none",
    padding: "lg",
  },
});

const contentMaxWidth = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  "4xl": "max-w-4xl",
  "5xl": "max-w-5xl",
  full: "max-w-full",
} as const;

function Section({
  className,
  background,
  padding,
  maxWidth = "5xl",
  centered = true,
  children,
  ...props
}: React.ComponentProps<"section"> &
  VariantProps<typeof sectionVariants> & {
    maxWidth?: keyof typeof contentMaxWidth;
    centered?: boolean;
  }) {
  return (
    <section
      data-slot="section"
      className={cn(sectionVariants({ background, padding }), className)}
      {...props}
    >
      <div
        data-slot="section-content"
        className={cn(contentMaxWidth[maxWidth], centered && "mx-auto", "px-6")}
      >
        {children}
      </div>
    </section>
  );
}

export { Section, sectionVariants };

export type SectionProps = React.ComponentProps<typeof Section>;
