import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "Loading placeholder block",
  props: z.object({
    width: z.string().optional(),
    height: z.string().optional(),
    rounded: z.boolean().optional(),
    className: z.string().optional(),
  }),
  events: [],
  example: { width: "100%", height: "1rem" },
  negativeGuidance:
    "Do NOT use once real content is available. Do NOT replace progress feedback for long tasks.",
  usageContext: {
    whenToUse: "Use to preview layout while content is loading.",
  },
});
