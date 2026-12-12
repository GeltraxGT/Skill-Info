"use client";

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { ChevronDownIcon } from "lucide-react";

import { cn } from "../lib/utils";

function Accordion({ className, ...props }: AccordionPrimitive.Root.Props) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn("flex w-full flex-col", className)}
      {...props}
    />
  );
}

function AccordionItem({ className, ...props }: AccordionPrimitive.Item.Props) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        "not-last:border-b not-last:border-border-light",
        className,
      )}
      {...props}
    />
  );
}

function AccordionTrigger({
  className,
  children,
  ...props
}: AccordionPrimitive.Trigger.Props) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          // Base
          "no-highlight group/accordion-trigger relative flex flex-1 cursor-pointer items-start justify-between",
          "rounded-md py-4 text-left text-sm font-medium outline-none",
          // Transitions
          "transition-[color,background-color,border-color,box-shadow,opacity] duration-150 ease-smooth",
          "motion-reduce:transition-none",
          // Hover & focus
          "hover-only:hover:underline",
          "focus-visible:focus-ring",
          // Press feedback
          "motion-safe:active:scale-[0.98]",
          // Icon positioning
          "**:data-[slot=accordion-trigger-icon]:ml-auto",
          "**:data-[slot=accordion-trigger-icon]:size-4",
          "**:data-[slot=accordion-trigger-icon]:text-muted-foreground",
          // Disabled
          "aria-disabled:status-disabled",
          className,
        )}
        {...props}
      >
        {children}
        <ChevronDownIcon
          data-slot="accordion-trigger-icon"
          className={cn(
            "pointer-events-none shrink-0",
            "transition-transform duration-200 ease-smooth",
            "motion-reduce:transition-none",
            "group-data-[panel-open]/accordion-trigger:rotate-180",
          )}
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent({
  className,
  children,
  ...props
}: AccordionPrimitive.Panel.Props) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className={cn(
        // Height animation (Base UI provides --accordion-panel-height)
        "h-(--accordion-panel-height) overflow-hidden text-sm",
        "transition-[height] duration-200 ease-smooth",
        "motion-reduce:transition-none",
        // Starting/ending at 0 height
        "data-starting-style:h-0",
        "data-ending-style:h-0",
      )}
      {...props}
    >
      <div
        className={cn(
          "pt-0 pb-4",
          "[&_a]:underline [&_a]:underline-offset-3 [&_a]:hover-only:hover:text-foreground",
          "[&_p:not(:last-child)]:mb-4",
          className,
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Panel>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };

export type AccordionProps = React.ComponentProps<typeof Accordion>;
export type AccordionItemProps = React.ComponentProps<typeof AccordionItem>;
export type AccordionTriggerProps = React.ComponentProps<
  typeof AccordionTrigger
>;
export type AccordionContentProps = React.ComponentProps<
  typeof AccordionContent
>;
