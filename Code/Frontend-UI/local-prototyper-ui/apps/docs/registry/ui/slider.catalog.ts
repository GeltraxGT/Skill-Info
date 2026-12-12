import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description:
    "A range slider input for selecting a numeric value within a range",
  props: z.object({
    label: z.string().optional().describe("Label displayed above the slider"),
    min: z.number().optional().describe("Minimum value"),
    max: z.number().optional().describe("Maximum value"),
    step: z.number().optional().describe("Step increment"),
    value: z.number().optional().describe("Current slider value (bindable)"),
    disabled: z.boolean().optional().describe("Whether the slider is disabled"),
    checks: z
      .array(
        z.object({
          validator: z.string(),
          message: z.string(),
          args: z.record(z.string(), z.unknown()).optional(),
        }),
      )
      .nullable()
      .describe("Validation checks"),
    validateOn: z
      .enum(["change", "blur", "submit"])
      .nullable()
      .describe("When to validate"),
  }),
  events: ["change", "blur"],
  example: { label: "Volume", min: 0, max: 100, step: 1, value: 50 },
});
