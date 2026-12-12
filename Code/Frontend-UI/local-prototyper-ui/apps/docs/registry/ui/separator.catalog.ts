import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "A visual divider between sections of content",
  props: z.object({
    orientation: z
      .enum(["horizontal", "vertical"])
      .optional()
      .describe("Direction of the separator line, defaults to horizontal"),
    decorative: z
      .boolean()
      .optional()
      .describe(
        "If true, the separator is purely decorative and hidden from assistive technology",
      ),
  }),
  events: [],
  example: { orientation: "horizontal" },
});
