import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "A progress bar indicating completion status",
  props: z.object({
    value: z.number().min(0).max(100).describe("Progress value from 0 to 100"),
    label: z
      .string()
      .optional()
      .describe("Label displayed above the progress bar"),
    color: z
      .enum(["default", "success", "warning", "destructive", "info"])
      .optional()
      .describe("Color variant of the progress fill"),
    size: z
      .enum(["sm", "md", "lg", "xl"])
      .optional()
      .describe("Height of the progress bar"),
  }),
  events: [],
  example: {
    value: 65,
    label: "Upload progress",
    color: "default",
    size: "md",
  },
});
