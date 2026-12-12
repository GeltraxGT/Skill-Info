import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description:
    "A card that appears on hover to show a preview of linked content",
  props: z.object({
    trigger: z.string().describe("Text displayed as the hover trigger"),
    side: z
      .enum(["top", "bottom"])
      .optional()
      .describe("Side of the trigger where the card appears"),
    align: z
      .enum(["start", "center", "end"])
      .optional()
      .describe("Alignment of the card relative to the trigger"),
  }),
  events: [],
  example: { trigger: "Hover me", side: "bottom", align: "center" },
});
