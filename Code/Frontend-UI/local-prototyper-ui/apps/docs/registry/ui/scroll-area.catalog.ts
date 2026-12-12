import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description:
    "A scrollable container with styled scrollbars for overflowing content",
  props: z.object({
    orientation: z
      .enum(["vertical", "horizontal", "both"])
      .optional()
      .describe("Scroll direction"),
    className: z
      .string()
      .optional()
      .describe("Additional CSS classes for the container"),
  }),
  events: [],
  example: { orientation: "vertical" },
});
