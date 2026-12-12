"use client";

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from "@/registry/ui/autocomplete";

const items = [
  {
    value: "frontend",
    items: ["React", "Vue", "Svelte", "Angular", "Solid"],
  },
  {
    value: "backend",
    items: ["Node.js", "Django", "Rails", "Spring", "FastAPI"],
  },
];

export default function AutocompleteSections() {
  return (
    <Autocomplete items={items}>
      <AutocompleteInput placeholder="Search frameworks..." />
      <AutocompleteContent>
        <AutocompleteEmpty>No results found.</AutocompleteEmpty>
        <AutocompleteList>
          {(group) => (
            <AutocompleteGroup key={group.value}>
              <AutocompleteGroupLabel>
                {group.value === "frontend" ? "Frontend" : "Backend"}
              </AutocompleteGroupLabel>
              {group.items.map((item: string) => (
                <AutocompleteItem key={item} value={item}>
                  {item}
                </AutocompleteItem>
              ))}
            </AutocompleteGroup>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  );
}
