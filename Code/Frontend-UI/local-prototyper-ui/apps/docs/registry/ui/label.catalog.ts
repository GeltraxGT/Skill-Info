import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "A text label for form fields",
  props: z.object({
    text: z.string().describe("The label text content"),
    htmlFor: z
      .string()
      .optional()
      .describe("The id of the form element this label is associated with"),
  }),
  events: [],
  example: { text: "Email address" },
});
