import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "A group of checkboxes for selecting multiple values",
  props: z.object({
    label: z
      .string()
      .optional()
      .describe("Label displayed above the checkbox group"),
    options: z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
        }),
      )
      .describe("Checkbox options to display"),
    value: z.array(z.string()).optional().describe("Currently selected values"),
    orientation: z
      .enum(["vertical", "horizontal"])
      .optional()
      .describe("Layout orientation of the checkboxes"),
    disabled: z
      .boolean()
      .optional()
      .describe("Whether the checkbox group is disabled"),
  }),
  events: ["change"],
  example: {
    label: "Interests",
    options: [
      { label: "Design", value: "design" },
      { label: "Development", value: "dev" },
      { label: "Marketing", value: "marketing" },
    ],
    value: ["design"],
  },
});
