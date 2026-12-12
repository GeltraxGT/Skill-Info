import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "A toggle switch for on/off states",
  props: z.object({
    label: z.string().optional().describe("Label displayed next to the switch"),
    checked: z.boolean().optional().describe("Whether the switch is on"),
    disabled: z.boolean().optional().describe("Whether the switch is disabled"),
    size: z.enum(["sm", "md", "lg"]).optional().describe("Switch size variant"),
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
  example: { label: "Enable notifications", checked: false, size: "md" },
});
