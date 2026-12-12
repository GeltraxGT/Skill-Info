import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "A paragraph of text with optional styling variants",
  props: z.object({
    content: z.string().describe("The text content to display"),
    variant: z
      .enum(["body", "lead", "muted", "small"])
      .optional()
      .describe(
        "Text style variant: body (default), lead (larger intro text), muted (subdued), small (smaller text)",
      ),
  }),
  events: [],
  example: { content: "This is a paragraph of text.", variant: "body" },
});
