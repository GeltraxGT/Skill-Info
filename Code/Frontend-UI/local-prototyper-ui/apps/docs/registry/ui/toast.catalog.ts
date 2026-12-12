import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description:
    "A self-dismissing notification card. Auto-hides after a configurable duration with a color accent based on variant.",
  props: z.object({
    title: z.string().describe("Toast heading text"),
    description: z
      .string()
      .optional()
      .describe("Optional description below the title"),
    variant: z
      .enum(["default", "success", "destructive", "warning"])
      .optional()
      .describe("Visual style variant"),
    duration: z
      .number()
      .optional()
      .describe("Auto-dismiss duration in milliseconds (defaults to 5000)"),
  }),
  events: ["dismiss"],
  example: {
    title: "Success!",
    description: "Your changes have been saved.",
    variant: "success",
  },
});
