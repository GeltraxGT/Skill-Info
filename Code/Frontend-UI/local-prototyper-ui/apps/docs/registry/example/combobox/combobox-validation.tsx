"use client";

import { Button } from "@/registry/ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/registry/ui/combobox";
import { FieldError } from "@/registry/ui/field";

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];

export default function ComboboxValidation() {
  return (
    <form className="flex flex-col gap-2">
      <Combobox items={frameworks} name="framework" required>
        <label className="text-sm font-medium">Framework</label>
        <ComboboxInput placeholder="Select a framework" />
        <FieldError />
        <ComboboxContent>
          <ComboboxEmpty>No results found.</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <Button className="w-fit" type="submit">
        Submit
      </Button>
    </form>
  );
}
