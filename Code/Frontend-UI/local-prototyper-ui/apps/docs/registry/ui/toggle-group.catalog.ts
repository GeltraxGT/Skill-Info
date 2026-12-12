import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description:
    "A group of toggle buttons where one or multiple items can be active",
  props: z.object({
    items: z
      .array(
        z.object({
          label: z.string().describe("Button label text"),
          value: z.string().describe("Unique identifier for the toggle item"),
        }),
      )
      .describe("Toggle items"),
    value: z
      .union([z.string(), z.array(z.string())])
      .optional()
      .describe("Active value(s) — string for single, array for multiple"),
    type: z.enum(["single", "multiple"]).optional().describe("Selection mode"),
  }),
  events: ["change"],
  example: {
    items: [
      { label: "Bold", value: "bold" },
      { label: "Italic", value: "italic" },
      { label: "Underline", value: "underline" },
    ],
    type: "multiple",
    value: ["bold"],
  },
});
