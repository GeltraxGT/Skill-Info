"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/registry/ui/combobox";

type Action = { label: string; value: string; description: string };

const actions: Action[] = [
  {
    label: "Add to queue",
    value: "add-to-queue",
    description: "Add to current watch queue.",
  },
  {
    label: "Add review",
    value: "add-review",
    description: "Post a review for the episode.",
  },
  {
    label: "Subscribe",
    value: "subscribe",
    description: "Get notified about new episodes.",
  },
  {
    label: "Report",
    value: "report",
    description: "Report an issue or violation.",
  },
];

export default function ComboboxTextSlots() {
  return (
    <Combobox items={actions} itemToStringLabel={(a) => a.label}>
      <ComboboxInput placeholder="Select an action" />
      <ComboboxContent>
        <ComboboxEmpty>No results found.</ComboboxEmpty>
        <ComboboxList>
          {(action: Action) => (
            <ComboboxItem
              key={action.value}
              value={action}
              className="flex flex-col items-start"
            >
              <span>{action.label}</span>
              <span className="text-sm text-muted-foreground">
                {action.description}
              </span>
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
