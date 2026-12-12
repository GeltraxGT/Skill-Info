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

// Responsive: 1 col by default, N cols at breakpoint
const colClasses: Record<string, Record<number, string>> = {
  sm: {
    1: "sm:grid-cols-1",
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-3",
    4: "sm:grid-cols-4",
    5: "sm:grid-cols-5",
    6: "sm:grid-cols-6",
  },
  md: {
    1: "md:grid-cols-1",
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "md:grid-cols-4",
    5: "md:grid-cols-5",
    6: "md:grid-cols-6",
  },
  lg: {
    1: "lg:grid-cols-1",
    2: "lg:grid-cols-2",
    3: "lg:grid-cols-3",
    4: "lg:grid-cols-4",
    5: "lg:grid-cols-5",
    6: "lg:grid-cols-6",
  },
  never: {
    1: "grid-cols-1",
    2: "grid-cols-2",
    3: "grid-cols-3",
    4: "grid-cols-4",
    5: "grid-cols-5",
    6: "grid-cols-6",
  },
};

const spanClasses: Record<string, Record<number, string>> = {
  sm: {
    1: "sm:col-span-1",
    2: "sm:col-span-2",
    3: "sm:col-span-3",
    4: "sm:col-span-4",
    5: "sm:col-span-5",
    6: "sm:col-span-6",
  },
  md: {
    1: "md:col-span-1",
    2: "md:col-span-2",
    3: "md:col-span-3",
    4: "md:col-span-4",
    5: "md:col-span-5",
    6: "md:col-span-6",
  },
  lg: {
    1: "lg:col-span-1",
    2: "lg:col-span-2",
    3: "lg:col-span-3",
    4: "lg:col-span-4",
    5: "lg:col-span-5",
    6: "lg:col-span-6",
  },
  never: {
    1: "col-span-1",
    2: "col-span-2",
    3: "col-span-3",
    4: "col-span-4",
    5: "col-span-5",
    6: "col-span-6",
  },
};

function Columns({
  className,
  count = 3,
  gap = 4,
  collapse = "md",
  children,
  ...props
}: React.ComponentProps<"div"> & {
  count?: 1 | 2 | 3 | 4 | 5 | 6;
  gap?: number;
  collapse?: "sm" | "md" | "lg" | "never";
}) {
  return (
    <div
      data-slot="columns"
      className={cn(
        "grid grid-cols-1",
        colClasses[collapse]?.[count],
        gapMap[gap],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

function Column({
  className,
  span = 1,
  collapse = "md",
  children,
  ...props
}: React.ComponentProps<"div"> & {
  span?: 1 | 2 | 3 | 4 | 5 | 6;
  collapse?: "sm" | "md" | "lg" | "never";
}) {
  return (
    <div
      data-slot="column"
      className={cn(span > 1 && spanClasses[collapse]?.[span], className)}
      {...props}
    >
      {children}
    </div>
  );
}

export { Columns, Column };

export type ColumnsProps = React.ComponentProps<typeof Columns>;
export type ColumnProps = React.ComponentProps<typeof Column>;
