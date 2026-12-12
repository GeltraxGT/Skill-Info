"use client";

import type { ComponentRenderProps } from "../../react";
import { cn } from "../utils";

interface RowProps {
  gap?: number;
  align?: "start" | "center" | "end" | "stretch" | "baseline";
  justify?: "start" | "center" | "end" | "between" | "around" | "evenly";
  wrap?: boolean;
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

const alignClasses: Record<string, string> = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
  baseline: "items-baseline",
};

const justifyClasses: Record<string, string> = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between",
  around: "justify-around",
  evenly: "justify-evenly",
};

export function RowWrapper({
  props,
  children,
}: ComponentRenderProps<RowProps>) {
  const {
    gap = 3,
    align = "center",
    justify = "start",
    wrap = false,
    className,
  } = props;

  return (
    <div
      data-slot="row"
      className={cn(
        "flex flex-row",
        gapClasses[gap] ?? `gap-[${gap * 0.25}rem]`,
        alignClasses[align],
        justifyClasses[justify],
        wrap && "flex-wrap",
        className,
      )}
    >
      {children}
    </div>
  );
}
