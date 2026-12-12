import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "Searchable input with suggestions",
  props: z.object({
    label: z.string().optional(),
    placeholder: z.string().optional(),
    options: z.array(
      z.object({
        label: z.string(),
        value: z.string(),
      }),
    ),
    value: z.string().optional(),
    disabled: z.boolean().optional(),
  }),
  events: [
    {
      name: "change",
      description: "Selection changes",
      payload: "{ value: string }",
    },
    {
      name: "focus",
      description: "Input focused",
      payload: "{}",
    },
    {
      name: "blur",
      description: "Input blurred",
      payload: "{}",
    },
  ],
  example: {
    label: "Assignee",
    placeholder: "Search teammates…",
    options: [
      { label: "Ada", value: "ada" },
      { label: "Grace", value: "grace" },
    ],
  },
  negativeGuidance:
    "Do NOT use for long static lists. Do NOT use when free text is required.",
  usageContext: {
    whenToUse:
      "Use for quick search-and-select fields with typeahead suggestions.",
  },
});
