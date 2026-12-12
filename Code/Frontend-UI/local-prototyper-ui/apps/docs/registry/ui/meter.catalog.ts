import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "A meter gauge indicating a value within a known range",
  props: z.object({
    value: z.number().describe("Current meter value"),
    min: z.number().optional().describe("Minimum value (default 0)"),
    max: z.number().optional().describe("Maximum value (default 100)"),
    label: z.string().optional().describe("Label displayed above the meter"),
    color: z
      .enum(["default", "success", "warning", "destructive", "info"])
      .optional()
      .describe("Color variant of the meter fill"),
  }),
  events: [],
  example: { value: 75, label: "Storage", color: "warning", max: 100 },
});
