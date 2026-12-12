"use client";

import type { ComponentRenderProps } from "../../react";
import { cn } from "../utils";

interface ColumnsProps {
  count?: number;
  gap?: number;
  collapse?: "sm" | "md" | "lg" | "never";
  className?: string;
}

interface ColumnProps {
  span?: number;
  collapse?: "sm" | "md" | "lg" | "never";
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

/**
 * Breakpoint values matching Tailwind defaults.
 * Used for inline CSS media-query-free responsive grid via CSS custom properties.
 */
const breakpointWidths: Record<string, string> = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
};

export function ColumnsWrapper({
  props,
  children,
}: ComponentRenderProps<ColumnsProps>) {
  const { count = 3, gap = 4, collapse = "md", className } = props;

  // Use a CSS container query approach: set grid-template-columns via inline style
  // with a @media rule injected as a scoped style. This avoids Tailwind source scanning issues.
  const gridCols = `repeat(${count}, minmax(0, 1fr))`;
  const breakpoint = breakpointWidths[collapse];

  // For "never" collapse, always show columns
  // For responsive, use inline style with CSS variable + Tailwind responsive grid-cols-1
  const style: React.CSSProperties = breakpoint
    ? {} // Handled via scoped <style> below
    : { gridTemplateColumns: gridCols };

  // Generate a stable ID from count + collapse to scope the media query
  const scopeId = `cols-${collapse}-${count}`;

  return (
    <>
      {breakpoint && (
        <style>{`
          @media (min-width: ${breakpoint}) {
            [data-columns-id="${scopeId}"] {
              grid-template-columns: ${gridCols} !important;
            }
          }
        `}</style>
      )}
      <div
        data-slot="columns"
        data-columns-id={breakpoint ? scopeId : undefined}
        style={style}
        className={cn(
          "grid grid-cols-1",
          gapClasses[gap] ?? `gap-[${gap * 0.25}rem]`,
          className,
        )}
      >
        {children}
      </div>
    </>
  );
}

export function ColumnWrapper({
  props,
  children,
}: ComponentRenderProps<ColumnProps>) {
  const { span = 1, className } = props;

  const style: React.CSSProperties =
    span > 1 ? { gridColumn: `span ${span} / span ${span}` } : {};

  return (
    <div data-slot="column" style={style} className={cn(className)}>
      {children}
    </div>
  );
}
