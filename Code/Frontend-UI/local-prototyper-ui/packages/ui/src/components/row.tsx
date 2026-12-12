"use client";

import { cn } from "../lib/utils";

const gapMap: Record<number, string> = {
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

const alignMap = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
  baseline: "items-baseline",
} as const;

const justifyMap = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between",
  around: "justify-around",
  evenly: "justify-evenly",
} as const;

function Row({
  className,
  gap = 3,
  align = "center",
  justify = "start",
  wrap = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  gap?: number;
  align?: keyof typeof alignMap;
  justify?: keyof typeof justifyMap;
  wrap?: boolean;
}) {
  return (
    <div
      data-slot="row"
      className={cn(
        "flex flex-row",
        gapMap[gap] ?? `gap-${gap}`,
        alignMap[align],
        justifyMap[justify],
        wrap && "flex-wrap",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export { Row };

export type RowProps = React.ComponentProps<typeof Row>;
