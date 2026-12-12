import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "A small label for status, categories, or counts",
  props: z.object({
    text: z.string().describe("Badge text content"),
    variant: z
      .enum(["default", "secondary", "destructive", "outline"])
      .optional()
      .describe("Visual style variant"),
  }),
  events: [],
  example: { text: "New", variant: "default" },
});
