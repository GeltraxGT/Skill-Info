import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "Color field with picker controls",
  props: z.object({
    label: z.string().optional(),
    value: z.string().optional(),
    showAlpha: z.boolean().optional(),
    showInput: z.boolean().optional(),
  }),
  events: [
    {
      name: "change",
      description: "Color changes",
      payload: "{ value: string }",
    },
  ],
  example: { label: "Brand color", value: "#6366f1", showInput: true },
  negativeGuidance:
    "Do NOT use for simple preset-only choices. Do NOT hide the current color value.",
  usageContext: {
    whenToUse: "Use when people must pick or fine-tune a color value.",
  },
});
