import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "Keyboard-first command search overlay",
  props: z.object({
    placeholder: z.string().optional(),
    groups: z.array(
      z.object({
        heading: z.string(),
        items: z.array(
          z.object({
            label: z.string(),
            value: z.string(),
            shortcut: z.string().optional(),
          }),
        ),
      }),
    ),
  }),
  events: [
    {
      name: "select",
      description: "Command selected",
      payload: "{ value: string }",
    },
  ],
  example: {
    placeholder: "Search commands…",
    groups: [
      {
        heading: "Navigation",
        items: [{ label: "Go to dashboard", value: "dashboard" }],
      },
    ],
  },
  negativeGuidance:
    "Do NOT use as persistent navigation. Do NOT overload it with every action.",
  usageContext: {
    whenToUse:
      "Use for quick keyboard-driven search across actions or destinations.",
  },
});
