"use client";

import { ScrollArea } from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";

interface ScrollAreaProps {
  orientation?: "vertical" | "horizontal" | "both";
  className?: string;
}

export function ScrollAreaWrapper({
  props,
  children,
}: ComponentRenderProps<ScrollAreaProps>) {
  const { className } = props;

  return <ScrollArea className={className}>{children}</ScrollArea>;
}
