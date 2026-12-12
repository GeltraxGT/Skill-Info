import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "A circular avatar displaying a user image or fallback initials",
  props: z.object({
    src: z.string().optional().describe("URL of the avatar image"),
    fallback: z
      .string()
      .describe(
        "Fallback text shown when image is unavailable (typically initials)",
      ),
    alt: z.string().optional().describe("Alt text for the avatar image"),
    size: z.enum(["sm", "default", "lg"]).optional().describe("Avatar size"),
  }),
  events: [],
  example: { fallback: "JD", size: "default" },
});
