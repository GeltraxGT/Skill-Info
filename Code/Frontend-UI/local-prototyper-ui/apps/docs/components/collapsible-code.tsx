"use client";

import { useState, useRef, useEffect, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

interface CollapsibleCodeProps {
  children: ReactNode;
  maxLines?: number;
  className?: string;
}

export function CollapsibleCode({
  children,
  maxLines = 15,
  className,
}: CollapsibleCodeProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [needsCollapse, setNeedsCollapse] = useState(false);
  const [fullHeight, setFullHeight] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  // Approximate collapsed height based on line count.
  // Code blocks use ~20px per line (text-sm with line-height ~1.43).
  const lineHeight = 20;
  const collapsedHeight = maxLines * lineHeight;

  useEffect(() => {
    if (contentRef.current) {
      const scrollHeight = contentRef.current.scrollHeight;
      setFullHeight(scrollHeight);
      // Only show collapse controls if content exceeds the threshold
      setNeedsCollapse(scrollHeight > collapsedHeight + lineHeight);
    }
  }, [children, collapsedHeight, lineHeight]);

  // If content is short enough, render without collapse controls
  if (!needsCollapse) {
    return (
      <div className={cn("relative", className)}>
        <div ref={contentRef}>{children}</div>
      </div>
    );
  }

  return (
    <div className={cn("relative", className)}>
      {/* Collapsible content area */}
      <div
        ref={contentRef}
        className={cn(
          "overflow-hidden",
          "motion-safe:transition-[max-height] motion-safe:duration-300 motion-safe:[transition-timing-function:var(--ease-out-fluid)]",
        )}
        style={{
          maxHeight: isExpanded ? fullHeight : collapsedHeight,
        }}
      >
        {children}
      </div>

      {/* Gradient fade overlay when collapsed */}
      {!isExpanded && (
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 rounded-b-lg bg-gradient-to-t from-[oklch(var(--muted))] to-transparent"
          aria-hidden="true"
        />
      )}

      {/* Toggle button */}
      <button
        type="button"
        onClick={() => setIsExpanded((prev) => !prev)}
        className={cn(
          "flex w-full items-center justify-center gap-1.5 py-2 text-xs font-medium",
          "text-[oklch(var(--muted-foreground))] hover:text-[oklch(var(--foreground))]",
          "motion-safe:transition-colors motion-safe:duration-150 motion-safe:[transition-timing-function:var(--ease-smooth)]",
          "cursor-pointer",
        )}
      >
        {isExpanded ? "Show less" : "Show more"}
        <ChevronDown
          className={cn(
            "size-3.5",
            "motion-safe:transition-transform motion-safe:duration-200 motion-safe:[transition-timing-function:var(--ease-out-fluid)]",
            isExpanded && "rotate-180",
          )}
        />
      </button>
    </div>
  );
}
