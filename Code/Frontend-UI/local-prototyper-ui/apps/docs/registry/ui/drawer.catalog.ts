import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description:
    "A slide-in panel/sheet with a drag handle indicator. Opens from any edge of the screen.",
  props: z.object({
    title: z.string().optional().describe("Drawer heading text"),
    description: z
      .string()
      .optional()
      .describe("Optional description below the title"),
    side: z
      .enum(["top", "bottom", "left", "right"])
      .optional()
      .describe("Edge from which the drawer slides in (defaults to 'bottom')"),
    openPath: z
      .string()
      .describe("State path (JSON Pointer) for the open/close boolean"),
  }),
  slots: ["content"],
  events: ["open", "close"],
  example: {
    title: "Settings",
    openPath: "/drawerOpen",
    side: "bottom",
  },
});
