import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "A toggle button with pressed/unpressed state",
  props: z.object({
    label: z.string().describe("Text label for the toggle button"),
    pressed: z.boolean().optional().describe("Whether the toggle is pressed"),
    variant: z
      .enum(["default", "outline"])
      .optional()
      .describe("Visual variant of the toggle"),
    size: z
      .enum(["default", "sm", "lg"])
      .optional()
      .describe("Size of the toggle button"),
  }),
  events: ["toggle"],
  example: {
    label: "Bold",
    pressed: false,
    variant: "default",
    size: "default",
  },
});
