import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "A heading element for section titles and page structure",
  props: z.object({
    text: z.string().describe("The heading text content"),
    level: z
      .number()
      .int()
      .min(1)
      .max(6)
      .optional()
      .describe(
        "Heading level from 1 (largest) to 6 (smallest), defaults to 2",
      ),
  }),
  events: [],
  example: { text: "Section Title", level: 2 },
});
