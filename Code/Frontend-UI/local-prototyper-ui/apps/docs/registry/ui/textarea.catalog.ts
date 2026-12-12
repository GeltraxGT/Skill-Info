import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "A multi-line text area for longer form input",
  props: z.object({
    label: z.string().optional().describe("Label displayed above the textarea"),
    placeholder: z.string().optional().describe("Placeholder text"),
    value: z.string().optional().describe("Controlled textarea value"),
    rows: z.number().optional().describe("Number of visible text rows"),
    disabled: z
      .boolean()
      .optional()
      .describe("Whether the textarea is disabled"),
  }),
  events: ["change", "blur", "focus"],
  example: { label: "Message", placeholder: "Type your message…", rows: 3 },
});
