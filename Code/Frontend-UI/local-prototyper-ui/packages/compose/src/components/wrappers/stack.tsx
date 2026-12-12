"use client";

import type { ComponentRenderProps } from "../../react";
import { cn } from "../utils";

interface StackProps {
  gap?: number;
  align?: "start" | "center" | "end" | "stretch";
  className?: string;
}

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

export function StackWrapper({
  props,
  children,
}: ComponentRenderProps<StackProps>) {
  const { gap = 3, align, className } = props;

  return (
    <div
      data-slot="stack"
      className={cn(
        "flex flex-col",
        gapClasses[gap] ?? `gap-[${gap * 0.25}rem]`,
        align && `items-${align}`,
        className,
      )}
    >
      {children}
    </div>
  );
}
