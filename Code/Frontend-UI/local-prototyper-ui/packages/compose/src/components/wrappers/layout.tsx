"use client";

import type { ComponentRenderProps } from "../../react";
import { cn } from "../utils";

interface LayoutProps {
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "4xl" | "5xl" | "full";
  padding?: number;
  centered?: boolean;
  gap?: number;
  className?: string;
}

const maxWidthClasses: Record<string, string> = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  "4xl": "max-w-4xl",
  "5xl": "max-w-5xl",
  full: "max-w-full",
};

const gapClasses: Record<number, string> = {
  0: "gap-0",
  1: "gap-1",
  2: "gap-2",
  3: "gap-3",
  4: "gap-4",
  5: "gap-5",
  6: "gap-6",
  8: "gap-8",
  10: "gap-10",
  12: "gap-12",
};

const paddingClasses: Record<number, string> = {
  0: "p-0",
  1: "p-1",
  2: "p-2",
  3: "p-3",
  4: "p-4",
  5: "p-5",
  6: "p-6",
  8: "p-8",
  10: "p-10",
  12: "p-12",
};

export function LayoutWrapper({
  props,
  children,
}: ComponentRenderProps<LayoutProps>) {
  const {
    maxWidth = "5xl",
    padding = 6,
    centered = true,
    gap = 6,
    className,
  } = props;

  return (
    <div
      data-slot="layout"
      className={cn(
        "flex flex-col",
        maxWidth && (maxWidthClasses[maxWidth] ?? `max-w-[${maxWidth}]`),
        centered && "mx-auto",
        gapClasses[gap] ?? `gap-[${gap * 0.25}rem]`,
        paddingClasses[padding] ?? `p-[${padding * 0.25}rem]`,
        className,
      )}
    >
      {children}
    </div>
  );
}
