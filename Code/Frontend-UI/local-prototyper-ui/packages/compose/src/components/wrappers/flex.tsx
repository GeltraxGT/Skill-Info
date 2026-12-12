"use client";

import type { ComponentRenderProps } from "../../react";
import { cn } from "../utils";

interface FlexProps {
  direction?: "row" | "col" | "row-reverse" | "col-reverse";
  gap?: number;
  align?: "start" | "center" | "end" | "stretch" | "baseline";
  justify?: "start" | "center" | "end" | "between" | "around" | "evenly";
  wrap?: boolean;
  className?: string;
}

const directionClasses: Record<string, string> = {
  row: "flex-row",
  col: "flex-col",
  "row-reverse": "flex-row-reverse",
  "col-reverse": "flex-col-reverse",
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

export function FlexWrapper({
  props,
  children,
}: ComponentRenderProps<FlexProps>) {
  const { direction = "row", gap = 3, align, justify, wrap, className } = props;

  return (
    <div
      data-slot="flex"
      className={cn(
        "flex",
        directionClasses[direction] ?? "flex-row",
        gapClasses[gap] ?? `gap-[${gap * 0.25}rem]`,
        align && `items-${align}`,
        justify && `justify-${justify}`,
        wrap && "flex-wrap",
        className,
      )}
    >
      {children}
    </div>
  );
}
