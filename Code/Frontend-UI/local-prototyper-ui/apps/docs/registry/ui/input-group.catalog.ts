import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "A text input with optional prefix and suffix text addons",
  props: z.object({
    value: z.string().optional().describe("Controlled input value"),
    placeholder: z.string().optional().describe("Placeholder text"),
    prefix: z
      .string()
      .optional()
      .describe("Text addon displayed before the input"),
    suffix: z
      .string()
      .optional()
      .describe("Text addon displayed after the input"),
    type: z
      .enum(["text", "email", "password", "number", "search", "tel", "url"])
      .optional()
      .describe("Input type"),
    disabled: z.boolean().optional().describe("Whether the input is disabled"),
    size: z
      .enum(["sm", "default", "lg"])
      .optional()
      .describe("Size of the input group"),
  }),
  events: ["change", "focus", "blur"],
  example: {
    placeholder: "Amount",
    prefix: "$",
    suffix: ".00",
  },
});
