import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "A toolbar of action buttons with optional separators",
  props: z.object({
    items: z
      .array(
        z.object({
          label: z.string().describe("Button label or separator"),
          value: z
            .string()
            .optional()
            .describe("Action value emitted on click"),
          type: z
            .enum(["button", "separator"])
            .optional()
            .describe("Item type"),
          variant: z
            .enum(["default", "outline", "ghost"])
            .optional()
            .describe("Button visual variant"),
          disabled: z
            .boolean()
            .optional()
            .describe("Whether the button is disabled"),
        }),
      )
      .describe("Toolbar items"),
    orientation: z
      .enum(["horizontal", "vertical"])
      .optional()
      .describe("Layout direction of the toolbar"),
  }),
  events: ["action"],
  example: {
    items: [
      { label: "Bold", value: "bold" },
      { label: "Italic", value: "italic" },
      { type: "separator", label: "" },
      { label: "Link", value: "link" },
    ],
  },
});
