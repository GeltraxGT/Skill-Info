import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description:
    "A group of radio buttons for selecting a single option from a list",
  props: z.object({
    label: z.string().optional().describe("Label for the radio group fieldset"),
    options: z
      .array(
        z.object({
          label: z.string().describe("Display label for the option"),
          value: z.string().describe("Value of the option"),
        }),
      )
      .describe("Available radio options"),
    value: z
      .string()
      .optional()
      .describe("Currently selected value (bindable)"),
    orientation: z
      .enum(["vertical", "horizontal"])
      .optional()
      .describe("Layout direction of the radio buttons"),
    disabled: z
      .boolean()
      .optional()
      .describe("Whether the radio group is disabled"),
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
  example: {
    label: "Select a plan",
    options: [
      { label: "Free", value: "free" },
      { label: "Pro", value: "pro" },
      { label: "Enterprise", value: "enterprise" },
    ],
    value: "free",
  },
});
