import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description:
    "A modal dialog or side sheet overlay. Open/close is controlled via a state binding path.",
  props: z.object({
    title: z.string().describe("Dialog heading text"),
    description: z
      .string()
      .optional()
      .describe("Optional description below the title"),
    openPath: z
      .string()
      .describe("State path (JSON Pointer) for the open/close boolean"),
    side: z
      .enum(["top", "bottom", "left", "right"])
      .optional()
      .describe(
        "When set, renders as a sheet/drawer anchored to this edge instead of a centered modal",
      ),
  }),
  events: [],
  example: { title: "Confirm action", openPath: "/dialogOpen" },
});
