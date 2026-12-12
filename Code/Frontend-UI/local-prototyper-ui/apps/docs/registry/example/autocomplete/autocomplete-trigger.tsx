"use client";

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from "@/registry/ui/autocomplete";

const colors = ["Red", "Orange", "Yellow", "Green", "Blue", "Indigo", "Violet"];

export default function AutocompleteTrigger() {
  return (
    <Autocomplete items={colors}>
      <AutocompleteInput placeholder="Search colors..." showTrigger />
      <AutocompleteContent>
        <AutocompleteEmpty>No colors found.</AutocompleteEmpty>
        <AutocompleteList>
          {(item) => (
            <AutocompleteItem key={item} value={item}>
              {item}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  );
}
