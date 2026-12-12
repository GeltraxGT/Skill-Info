import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "Searchable select for larger option sets",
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
    multiple: z.boolean().optional(),
    disabled: z.boolean().optional(),
  }),
  events: [
    {
      name: "change",
      description: "Selection changes",
      payload: "{ value: string }",
    },
    {
      name: "blur",
      description: "Field blurred",
      payload: "{}",
    },
  ],
  example: {
    label: "Framework",
    placeholder: "Choose a framework…",
    options: [
      { label: "Next.js", value: "next" },
      { label: "Astro", value: "astro" },
    ],
  },
  negativeGuidance:
    "Do NOT use for a tiny fixed list. Do NOT use when plain buttons are clearer.",
  usageContext: {
    whenToUse: "Use for searchable selects with medium or large option sets.",
  },
});
