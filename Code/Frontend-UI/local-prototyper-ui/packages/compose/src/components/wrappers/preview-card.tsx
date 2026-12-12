"use client";

import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";

interface PreviewCardProps {
  trigger: string;
  side?: "top" | "bottom";
  align?: "start" | "center" | "end";
}

export function PreviewCardWrapper({
  props,
  children,
}: ComponentRenderProps<PreviewCardProps>) {
  const { trigger, side = "bottom", align = "center" } = props;

  return (
    <HoverCard>
      <HoverCardTrigger className="text-primary underline underline-offset-4 cursor-pointer">
        {trigger}
      </HoverCardTrigger>
      <HoverCardContent side={side} align={align} className="p-4">
        {children}
      </HoverCardContent>
    </HoverCard>
  );
}
