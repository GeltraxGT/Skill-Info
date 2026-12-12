import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "Hierarchical list for nested items",
  props: z.object({
    items: z.array(
      z.object({
        label: z.string(),
        value: z.string(),
        children: z
          .array(
            z.object({
              label: z.string(),
              value: z.string(),
            }),
          )
          .optional(),
      }),
    ),
  }),
  events: [
    {
      name: "select",
      description: "Node selected",
      payload: "{ value: string }",
    },
  ],
  example: {
    items: [
      {
        label: "src",
        value: "src",
        children: [{ label: "components", value: "components" }],
      },
      { label: "package.json", value: "package-json" },
    ],
  },
  negativeGuidance:
    "Do NOT use for flat lists. Do NOT expand deep trees by default.",
  usageContext: {
    whenToUse: "Use for files, nested sections, or taxonomy navigation.",
  },
});
