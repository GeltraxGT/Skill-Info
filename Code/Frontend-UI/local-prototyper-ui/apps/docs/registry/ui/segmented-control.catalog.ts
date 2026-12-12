import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description:
    "A row of segments in a pill container for selecting one option from a group",
  props: z.object({
    items: z
      .array(
        z.object({
          label: z.string().describe("Display text for the segment"),
          value: z.string().describe("Value of the segment"),
        }),
      )
      .describe("List of segment options"),
    value: z.string().optional().describe("Currently selected segment value"),
  }),
  events: ["change"],
  example: {
    items: [
      { label: "Day", value: "day" },
      { label: "Week", value: "week" },
      { label: "Month", value: "month" },
    ],
    value: "week",
  },
});
