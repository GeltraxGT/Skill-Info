import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description:
    "A context menu that appears on right-click. Displays a list of actions at the cursor position.",
  props: z.object({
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
  slots: ["content"],
  events: ["select"],
  example: {
    items: [
      { label: "Copy", value: "copy" },
      { label: "Paste", value: "paste" },
      { type: "separator", label: "" },
      { label: "Delete", value: "delete", variant: "destructive" },
    ],
  },
});
