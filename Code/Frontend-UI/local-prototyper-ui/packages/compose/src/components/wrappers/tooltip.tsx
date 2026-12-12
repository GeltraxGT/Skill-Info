"use client";

import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";

interface TooltipProps {
  content: string;
}

export function TooltipWrapper({
  props,
  children,
}: ComponentRenderProps<TooltipProps>) {
  const { content } = props;

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<span />}>{children}</TooltipTrigger>
        <TooltipContent>{content}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
