"use client";

import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible";

import { cn } from "../lib/utils";

function Collapsible({ className, ...props }: CollapsiblePrimitive.Root.Props) {
  return (
    <CollapsiblePrimitive.Root
      data-slot="collapsible"
      className={cn(className)}
      {...props}
    />
  );
}

function CollapsibleTrigger({
  className,
  ...props
}: CollapsiblePrimitive.Trigger.Props) {
  return (
    <CollapsiblePrimitive.Trigger
      data-slot="collapsible-trigger"
      className={cn("focus-visible:focus-ring no-highlight", className)}
      {...props}
    />
  );
}

function CollapsibleContent({
  className,
  ...props
}: CollapsiblePrimitive.Panel.Props) {
  return (
    <CollapsiblePrimitive.Panel
      data-slot="collapsible-content"
      className={cn(
        "overflow-hidden",
        "h-(--collapsible-panel-height) data-ending-style:h-0 data-starting-style:h-0",
        "transition-[height,opacity] duration-200 ease-smooth",
        "data-ending-style:opacity-0 data-starting-style:opacity-0",
        "motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  );
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent };

export type CollapsibleProps = React.ComponentProps<typeof Collapsible>;
export type CollapsibleTriggerProps = React.ComponentProps<
  typeof CollapsibleTrigger
>;
export type CollapsibleContentProps = React.ComponentProps<
  typeof CollapsibleContent
>;
