import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "A clickable button that triggers actions",
  props: z.object({
    label: z.string().describe("Button text content"),
    variant: z
      .enum([
        "default",
        "destructive",
        "outline",
        "secondary",
        "ghost",
        "link",
        "primary-soft",
        "destructive-soft",
        "success",
        "warning",
      ])
      .optional()
      .describe("Visual style variant"),
    size: z
      .enum(["default", "xs", "sm", "lg", "icon"])
      .optional()
      .describe("Button size"),
    disabled: z.boolean().optional().describe("Whether the button is disabled"),
    isPending: z
      .boolean()
      .optional()
      .describe("Whether the button shows a loading spinner"),
  }),
  events: ["press"],
  example: { label: "Click me", variant: "default" },
});
