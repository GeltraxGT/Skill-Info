import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "A text input field for user data entry",
  props: z.object({
    label: z.string().optional().describe("Label displayed above the input"),
    name: z.string().optional().describe("Field name for form submission"),
    placeholder: z.string().optional().describe("Placeholder text"),
    type: z
      .enum(["text", "email", "password", "number", "search", "tel", "url"])
      .optional()
      .describe("Input type"),
    disabled: z.boolean().optional().describe("Whether the input is disabled"),
    readOnly: z.boolean().optional().describe("Whether the input is read-only"),
    value: z.string().optional().describe("Controlled input value"),
  }),
  events: ["change", "focus", "blur", "submit"],
  example: { label: "Name", placeholder: "Enter your name…", type: "text" },
});
