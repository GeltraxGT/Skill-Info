import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description:
    "A tooltip that displays informational text when hovering over its trigger content",
  props: z.object({
    content: z.string().describe("Tooltip text to display on hover"),
  }),
  events: [],
  example: { content: "More information" },
});
