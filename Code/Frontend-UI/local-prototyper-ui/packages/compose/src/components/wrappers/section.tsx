"use client";

import type { ComponentRenderProps } from "../../react";
import { cn } from "../utils";

interface SectionProps {
  background?:
    | "none"
    | "default"
    | "surface"
    | "surface-secondary"
    | "surface-tertiary"
    | "muted"
    | "primary";
  padding?: "none" | "sm" | "md" | "lg" | "xl";
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "4xl" | "5xl" | "full";
  centered?: boolean;
  className?: string;
}

const bgClasses: Record<string, string> = {
  none: "",
  default: "bg-background",
  surface: "bg-surface",
  "surface-secondary": "bg-surface-secondary",
  "surface-tertiary": "bg-surface-tertiary",
  muted: "bg-muted",
  primary: "bg-primary text-primary-foreground",
};

const pyClasses: Record<string, string> = {
  none: "",
  sm: "py-6",
  md: "py-10",
  lg: "py-16",
  xl: "py-24",
};

const mwClasses: Record<string, string> = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  "4xl": "max-w-4xl",
  "5xl": "max-w-5xl",
  full: "max-w-full",
};

export function SectionWrapper({
  props,
  children,
}: ComponentRenderProps<SectionProps>) {
  const {
    background = "none",
    padding = "lg",
    maxWidth = "5xl",
    centered = true,
    className,
  } = props;

  return (
    <section
      data-slot="section"
      className={cn(
        "w-full",
        bgClasses[background],
        pyClasses[padding],
        className,
      )}
    >
      <div
        data-slot="section-content"
        className={cn(
          mwClasses[maxWidth],
          centered && "mx-auto",
          "flex flex-col gap-6 px-6",
        )}
      >
        {children}
      </div>
    </section>
  );
}
