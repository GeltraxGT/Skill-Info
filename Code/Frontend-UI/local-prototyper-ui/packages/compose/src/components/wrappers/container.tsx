"use client";

import type { ComponentRenderProps } from "../../react";
import { cn } from "../utils";

interface ContainerProps {
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "4xl" | "5xl" | "full";
  padding?: "none" | "sm" | "md" | "lg";
  centered?: boolean;
  className?: string;
}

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

const pxClasses: Record<string, string> = {
  none: "",
  sm: "px-3",
  md: "px-6",
  lg: "px-8",
};

export function ContainerWrapper({
  props,
  children,
}: ComponentRenderProps<ContainerProps>) {
  const {
    maxWidth = "5xl",
    padding = "md",
    centered = true,
    className,
  } = props;

  return (
    <div
      data-slot="container"
      className={cn(
        mwClasses[maxWidth],
        pxClasses[padding],
        centered && "mx-auto",
        "flex flex-col gap-4",
        className,
      )}
    >
      {children}
    </div>
  );
}
