"use client";

import type { ComponentRenderProps } from "../../react";
import { cn } from "../utils";

interface GridProps {
  columns?: number;
  gap?: number;
  className?: string;
}

const colClasses: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
  5: "grid-cols-5",
  6: "grid-cols-6",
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

export function GridWrapper({
  props,
  children,
}: ComponentRenderProps<GridProps>) {
  const { columns = 2, gap = 3, className } = props;

  return (
    <div
      data-slot="grid"
      className={cn(
        "grid",
        colClasses[columns] ?? `grid-cols-[repeat(${columns},minmax(0,1fr))]`,
        gapClasses[gap] ?? `gap-[${gap * 0.25}rem]`,
        className,
      )}
    >
      {children}
    </div>
  );
}
