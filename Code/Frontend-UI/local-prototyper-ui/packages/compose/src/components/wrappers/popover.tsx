"use client";

import { useState } from "react";
import {
  Button,
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";

interface PopoverProps {
  trigger: string;
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
}

export function PopoverWrapper({
  props,
  children,
  emit,
}: ComponentRenderProps<PopoverProps>) {
  const { trigger, side = "bottom", align = "center" } = props;
  const [open, setOpen] = useState(false);

  return (
    <Popover
      open={open}
      onOpenChange={(val: boolean) => {
        setOpen(val);
        emit(val ? "open" : "close");
      }}
    >
      <PopoverTrigger render={<Button variant="outline" />}>
        {trigger}
      </PopoverTrigger>
      <PopoverContent side={side} align={align} className="p-4">
        {children}
      </PopoverContent>
    </Popover>
  );
}
