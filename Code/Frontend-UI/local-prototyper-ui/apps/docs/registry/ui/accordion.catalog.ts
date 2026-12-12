import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "A collapsible accordion with expandable sections",
  props: z.object({
    items: z
      .array(
        z.object({
          title: z.string().describe("Header text for the accordion item"),
          value: z.string().describe("Unique identifier for the item"),
        }),
      )
      .describe("Accordion items"),
    type: z
      .enum(["single", "multiple"])
      .optional()
      .describe("Whether one or multiple items can be open at once"),
    collapsible: z
      .boolean()
      .optional()
      .describe("Whether an open item can be collapsed"),
  }),
  events: [],
  example: {
    items: [
      { title: "What is your refund policy?", value: "refund" },
      { title: "How do I contact support?", value: "support" },
      { title: "Can I change my plan?", value: "plan" },
    ],
    type: "single",
    collapsible: true,
  },
});
