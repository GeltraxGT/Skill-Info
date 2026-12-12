import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description:
    "A fieldset for grouping related form fields with an optional legend",
  props: z.object({
    legend: z
      .string()
      .optional()
      .describe("Legend text displayed at the top of the fieldset"),
    disabled: z
      .boolean()
      .optional()
      .describe("Whether the fieldset and all its children are disabled"),
  }),
  events: [],
  example: { legend: "Personal Information" },
});
