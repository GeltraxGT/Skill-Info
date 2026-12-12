import { z } from "zod";
import { defineComponent } from "@prototyperco/compose/catalog";

export default defineComponent({
  description: "A form container that handles submission",
  props: z.object({}),
  events: ["submit"],
  example: {},
});
