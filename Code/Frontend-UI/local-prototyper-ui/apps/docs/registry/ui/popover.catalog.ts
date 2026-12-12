import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "A floating panel that appears when clicking a trigger button",
  props: z.object({
    trigger: z.string().describe("Text displayed on the trigger button"),
    side: z
      .enum(["top", "bottom", "left", "right"])
      .optional()
      .describe("Side of the trigger where the content appears"),
    align: z
      .enum(["start", "center", "end"])
      .optional()
      .describe("Alignment of the content relative to the trigger"),
  }),
  events: ["open", "close"],
  example: { trigger: "Open popover", side: "bottom", align: "center" },
});
