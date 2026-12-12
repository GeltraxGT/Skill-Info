"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
} from "@/registry/ui/combobox";

const items = [
  {
    value: "fruits",
    items: ["Apple", "Banana", "Orange", "Pear", "Grape", "Strawberry"],
  },
  {
    value: "vegetables",
    items: ["Carrot", "Broccoli", "Spinach", "Potato", "Lettuce", "Tomato"],
  },
];

export default function ComboboxSections() {
  return (
    <Combobox items={items}>
      <ComboboxInput placeholder="Select a fruit or vegetable" />
      <ComboboxContent>
        <ComboboxEmpty>No results found.</ComboboxEmpty>
        <ComboboxList>
          {(group) => (
            <ComboboxGroup key={group.value}>
              <ComboboxLabel>
                {group.value === "fruits" ? "Fruits" : "Vegetables"}
              </ComboboxLabel>
              {group.items.map((item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              ))}
            </ComboboxGroup>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
