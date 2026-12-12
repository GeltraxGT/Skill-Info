import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "Compact loading indicator",
  props: z.object({
    size: z.enum(["sm", "md", "lg"]).optional(),
    label: z.string().optional(),
  }),
  events: [],
  example: { size: "md", label: "Loading" },
  negativeGuidance:
    "Do NOT use for long waits without context. Do NOT stack multiple spinners together.",
  usageContext: {
    whenToUse: "Use for short pending states or inline loading feedback.",
  },
});
