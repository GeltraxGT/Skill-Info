import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "A dropdown select field for choosing from a list of options",
  props: z.object({
    label: z.string().optional().describe("Label displayed above the select"),
    placeholder: z
      .string()
      .optional()
      .describe("Placeholder text when no value is selected"),
    options: z
      .array(
        z.object({
          label: z.string().describe("Display text for the option"),
          value: z.string().describe("Value of the option"),
        }),
      )
      .describe("List of selectable options"),
    value: z.string().optional().describe("Currently selected value"),
    disabled: z.boolean().optional().describe("Whether the select is disabled"),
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
  example: {
    label: "Country",
    placeholder: "Select a country…",
    options: [
      { label: "United States", value: "us" },
      { label: "Canada", value: "ca" },
      { label: "United Kingdom", value: "uk" },
    ],
  },
});
