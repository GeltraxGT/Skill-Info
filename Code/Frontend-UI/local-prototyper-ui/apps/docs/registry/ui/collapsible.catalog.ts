import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description:
    "A collapsible section with a trigger button to show/hide content",
  props: z.object({
    title: z.string().describe("Text displayed on the trigger button"),
    open: z.boolean().optional().describe("Whether the content is visible"),
  }),
  events: ["toggle"],
  example: { title: "Show details", open: false },
});
