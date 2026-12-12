import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "Adjustable split panels",
  props: z.object({
    direction: z.enum(["horizontal", "vertical"]).optional(),
    panels: z.array(
      z.object({
        defaultSize: z.number(),
        minSize: z.number().optional(),
        maxSize: z.number().optional(),
      }),
    ),
  }),
  events: [],
  example: {
    direction: "horizontal",
    panels: [
      { defaultSize: 35, minSize: 20 },
      { defaultSize: 65, minSize: 30 },
    ],
  },
  negativeGuidance:
    "Do NOT use on cramped mobile layouts. Do NOT rely on resizing for critical content.",
  usageContext: {
    whenToUse: "Use when adjacent panes need adjustable space.",
    isContainer: true,
  },
});
