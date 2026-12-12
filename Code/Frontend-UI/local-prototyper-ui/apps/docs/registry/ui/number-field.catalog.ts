import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "A numeric input with increment and decrement buttons",
  props: z.object({
    label: z.string().optional().describe("Label displayed above the input"),
    value: z.number().optional().describe("Controlled numeric value"),
    min: z.number().optional().describe("Minimum allowed value"),
    max: z.number().optional().describe("Maximum allowed value"),
    step: z.number().optional().describe("Step increment for buttons"),
    disabled: z.boolean().optional().describe("Whether the field is disabled"),
  }),
  events: ["change"],
  example: {
    label: "Quantity",
    value: 1,
    min: 0,
    max: 99,
    step: 1,
  },
});
