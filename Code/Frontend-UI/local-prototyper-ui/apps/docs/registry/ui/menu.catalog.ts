import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description:
    "A dropdown menu triggered by a button click. Displays a list of actions or options.",
  props: z.object({
    trigger: z.string().describe("Text displayed on the trigger button"),
    items: z
      .array(
        z.object({
          label: z.string().describe("Item display text"),
          value: z
            .string()
            .optional()
            .describe("Item value for selection events"),
          shortcut: z.string().optional().describe("Keyboard shortcut hint"),
          variant: z
            .enum(["default", "destructive"])
            .optional()
            .describe("Visual style"),
          disabled: z.boolean().optional().describe("Whether item is disabled"),
          type: z
            .enum(["item", "separator", "label"])
            .optional()
            .describe("Item type"),
        }),
      )
      .describe("Menu items to display"),
  }),
  events: ["select"],
  example: {
    trigger: "Options",
    items: [
      { label: "Edit", value: "edit" },
      { label: "Duplicate", value: "duplicate" },
      { type: "separator", label: "" },
      { label: "Delete", value: "delete", variant: "destructive" },
    ],
  },
});
