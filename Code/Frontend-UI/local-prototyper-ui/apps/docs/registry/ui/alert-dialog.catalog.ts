import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description:
    "A modal confirmation dialog that requires user acknowledgment. Used for destructive or important actions.",
  props: z.object({
    title: z.string().describe("Dialog heading text"),
    description: z
      .string()
      .optional()
      .describe("Explanatory text below the title"),
    action: z
      .string()
      .describe("Action button text (e.g. 'Delete', 'Confirm')"),
    cancel: z
      .string()
      .optional()
      .describe("Cancel button text (defaults to 'Cancel')"),
    variant: z
      .enum(["default", "destructive"])
      .optional()
      .describe("Visual style of the action button"),
    openPath: z
      .string()
      .describe("State path (JSON Pointer) for the open/close boolean"),
  }),
  events: ["confirm", "cancel"],
  example: {
    title: "Are you sure?",
    description: "This action cannot be undone.",
    action: "Delete",
    cancel: "Cancel",
    variant: "destructive",
    openPath: "/confirmOpen",
  },
});
