import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "A checkbox toggle for boolean values",
  props: z.object({
    label: z
      .string()
      .optional()
      .describe("Label displayed next to the checkbox"),
    checked: z.boolean().optional().describe("Whether the checkbox is checked"),
    disabled: z
      .boolean()
      .optional()
      .describe("Whether the checkbox is disabled"),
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
  events: ["change"],
  example: { label: "I agree to the terms", checked: false },
});
