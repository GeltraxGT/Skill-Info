import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "A horizontal navigation menu with optional dropdown panels",
  props: z.object({
    items: z
      .array(
        z.object({
          label: z.string().describe("Navigation link text"),
          href: z.string().optional().describe("Link URL"),
          active: z
            .boolean()
            .optional()
            .describe("Whether this is the active item"),
          children: z
            .array(
              z.object({
                label: z.string().describe("Sub-item label"),
                href: z.string().optional().describe("Sub-item URL"),
                description: z
                  .string()
                  .optional()
                  .describe("Sub-item description"),
              }),
            )
            .optional()
            .describe("Sub-navigation items shown in dropdown"),
        }),
      )
      .describe("Navigation items"),
  }),
  events: ["navigate"],
  example: {
    items: [
      { label: "Home", href: "/", active: true },
      {
        label: "Products",
        children: [
          { label: "Widget", href: "/widget", description: "A useful widget" },
          {
            label: "Gadget",
            href: "/gadget",
            description: "An amazing gadget",
          },
        ],
      },
      { label: "About", href: "/about" },
    ],
  },
});
