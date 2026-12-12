import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "Path trail for nested pages",
  props: z.object({
    items: z.array(
      z.object({
        label: z.string(),
        href: z.string().optional(),
      }),
    ),
    separator: z.string().optional(),
  }),
  events: [
    {
      name: "navigate",
      description: "Item selected",
      payload: "{ href?: string, label: string }",
    },
  ],
  example: {
    items: [
      { label: "Docs", href: "/docs" },
      { label: "Components", href: "/docs/components" },
      { label: "Breadcrumb" },
    ],
  },
  negativeGuidance:
    "Do NOT use as primary navigation. Do NOT show overly deep trails.",
  usageContext: {
    whenToUse:
      "Use to show the current path inside nested docs, settings, or app views.",
  },
});
