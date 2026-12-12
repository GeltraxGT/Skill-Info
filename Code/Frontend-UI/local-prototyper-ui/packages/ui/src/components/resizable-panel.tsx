"use client";

import { GripVertical } from "lucide-react";
import {
  Group,
  Panel,
  Separator,
  type GroupProps,
  type PanelProps,
  type SeparatorProps,
} from "react-resizable-panels";

import { cn } from "../lib/utils";

function ResizablePanelGroup({
  className,
  orientation = "horizontal",
  ...props
}: GroupProps) {
  return (
    <Group
      data-slot="resizable-panel-group"
      className={cn(
        "flex size-full",
        orientation === "vertical" && "flex-col",
        className,
      )}
      orientation={orientation}
      {...props}
    />
  );
}

function ResizablePanel({ className, ...props }: PanelProps) {
  return (
    <Panel data-slot="resizable-panel" className={cn(className)} {...props} />
  );
}

function ResizableHandle({
  withHandle,
  className,
  ...props
}: SeparatorProps & {
  withHandle?: boolean;
}) {
  return (
    <Separator
      data-slot="resizable-handle"
      className={cn(
        "bg-border relative flex w-px items-center justify-center",
        "after:absolute after:inset-y-0 after:-left-1 after:-right-1",
        "hover-only:hover:bg-primary/20",
        "focus-visible:focus-ring focus-visible:outline-1",
        "transition-colors duration-150 ease-smooth motion-reduce:transition-none",
        className,
      )}
      {...props}
    >
      {withHandle && (
        <div className="z-10 flex h-4 w-3 items-center justify-center rounded-sm border border-border bg-surface-secondary">
          <GripVertical className="size-2.5 text-muted-foreground" />
        </div>
      )}
    </Separator>
  );
}

export { ResizablePanelGroup, ResizablePanel, ResizableHandle };

export type ResizablePanelGroupProps = React.ComponentProps<
  typeof ResizablePanelGroup
>;
export type ResizablePanelProps = React.ComponentProps<typeof ResizablePanel>;
export type ResizableHandleProps = React.ComponentProps<typeof ResizableHandle>;
