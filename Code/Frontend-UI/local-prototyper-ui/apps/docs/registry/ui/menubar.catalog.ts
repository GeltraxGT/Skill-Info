import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "A horizontal menu bar with dropdown menus",
  props: z.object({
    menus: z
      .array(
        z.object({
          label: z.string().describe("Menu trigger label"),
          items: z
            .array(
              z.object({
                label: z.string().describe("Menu item text"),
                value: z.string().optional().describe("Item value"),
                shortcut: z
                  .string()
                  .optional()
                  .describe("Keyboard shortcut hint"),
                type: z
                  .enum(["item", "separator", "label"])
                  .optional()
                  .describe("Item type"),
                disabled: z
                  .boolean()
                  .optional()
                  .describe("Whether the item is disabled"),
                variant: z
                  .enum(["default", "destructive"])
                  .optional()
                  .describe("Item color variant"),
              }),
            )
            .describe("Menu items"),
        }),
      )
      .describe("Menu definitions"),
  }),
  events: ["select"],
  example: {
    menus: [
      {
        label: "File",
        items: [
          { label: "New", value: "new" },
          { label: "Open", value: "open" },
          { type: "separator", label: "" },
          { label: "Save", value: "save" },
        ],
      },
      {
        label: "Edit",
        items: [
          { label: "Undo", value: "undo", shortcut: "⌘Z" },
          { label: "Redo", value: "redo", shortcut: "⌘⇧Z" },
        ],
      },
    ],
  },
});
