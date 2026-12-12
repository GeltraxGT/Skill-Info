import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description:
    "A universal field wrapper that renders a label, description, and error message around content",
  props: z.object({
    label: z.string().optional().describe("Label displayed above the field"),
    description: z
      .string()
      .optional()
      .describe("Help text displayed below the label"),
    error: z
      .string()
      .optional()
      .describe("Error message displayed below the content"),
    invalid: z
      .boolean()
      .optional()
      .describe("Whether the field is in an invalid state"),
  }),
  events: [],
  slots: ["content"],
  example: {
    label: "Email",
    description: "We'll never share your email",
  },
});
