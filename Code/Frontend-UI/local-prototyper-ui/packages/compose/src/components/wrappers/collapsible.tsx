"use client";

import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";
import { useBoundProp } from "../../react";

interface CollapsibleProps {
  title: string;
  open?: boolean;
}

export function CollapsibleWrapper({
  props,
  children,
  emit,
  bindings,
}: ComponentRenderProps<CollapsibleProps>) {
  const { title } = props;
  const [open, setOpen] = useBoundProp<boolean>(props.open, bindings?.open);

  return (
    <Collapsible
      open={open ?? false}
      onOpenChange={(val: boolean) => {
        setOpen(val);
        emit("toggle");
      }}
    >
      <CollapsibleTrigger>{title}</CollapsibleTrigger>
      <CollapsibleContent>{children}</CollapsibleContent>
    </Collapsible>
  );
}
