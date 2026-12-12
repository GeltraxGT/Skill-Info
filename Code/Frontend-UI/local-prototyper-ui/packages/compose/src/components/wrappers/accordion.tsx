"use client";

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@prototyperco/ui";
import type { ComponentRenderProps } from "../../react";

interface AccordionProps {
  items: { title: string; value: string }[];
  type?: "single" | "multiple";
  collapsible?: boolean;
}

export function AccordionWrapper({
  props,
  children,
}: ComponentRenderProps<AccordionProps>) {
  const { items = [], type = "single" } = props;

  return (
    <Accordion multiple={type === "multiple"}>
      {items.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionTrigger>{item.title}</AccordionTrigger>
          <AccordionContent>{children}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
