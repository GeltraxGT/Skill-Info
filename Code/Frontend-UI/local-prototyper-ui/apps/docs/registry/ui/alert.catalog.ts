import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description:
    "An alert banner for displaying important messages with variant-based styling",
  props: z.object({
    title: z.string().describe("Alert heading text"),
    description: z
      .string()
      .optional()
      .describe("Optional description below the title"),
    variant: z
      .enum(["default", "destructive", "success", "warning", "info"])
      .optional()
      .describe("Visual style variant controlling color and icon"),
  }),
  events: [],
  example: { title: "Heads up!", variant: "info" },
});
