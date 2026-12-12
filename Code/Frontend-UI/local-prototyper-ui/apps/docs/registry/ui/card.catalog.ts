import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "A container card with optional header and content sections",
  props: z.object({
    title: z.string().optional().describe("Card header title"),
    description: z.string().optional().describe("Card header description"),
    variant: z
      .enum(["default", "secondary", "tertiary", "elevated", "transparent"])
      .optional()
      .describe(
        "Visual style variant controlling background, border, and shadow",
      ),
    interactive: z
      .boolean()
      .optional()
      .describe("When true, adds hover lift and press effects"),
    className: z.string().optional().describe("Additional CSS classes"),
  }),
  events: [],
  slots: ["content"],
  example: {
    title: "Welcome",
    description: "Get started with your dashboard",
    variant: "default",
  },
});
