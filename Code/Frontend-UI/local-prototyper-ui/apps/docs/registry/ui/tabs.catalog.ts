import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "A tabbed interface for switching between content panels",
  props: z.object({
    tabs: z
      .array(
        z.object({
          label: z.string().describe("Tab button label"),
          value: z.string().describe("Tab identifier value"),
        }),
      )
      .describe("Tab definitions"),
    value: z.string().optional().describe("Active tab value (bindable)"),
    variant: z
      .enum(["default", "line"])
      .optional()
      .describe("Visual style variant"),
  }),
  events: ["change"],
  example: {
    tabs: [
      { label: "Account", value: "account" },
      { label: "Settings", value: "settings" },
      { label: "Billing", value: "billing" },
    ],
    value: "account",
  },
});
