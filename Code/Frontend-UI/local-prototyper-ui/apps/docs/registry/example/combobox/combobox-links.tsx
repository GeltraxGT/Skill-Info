"use client";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/registry/ui/combobox";

type Company = { label: string; value: string; url: string };

const companies: Company[] = [
  { label: "Adobe", value: "adobe", url: "https://adobe.com/" },
  { label: "Apple", value: "apple", url: "https://apple.com/" },
  { label: "Google", value: "google", url: "https://google.com/" },
  { label: "Microsoft", value: "microsoft", url: "https://microsoft.com/" },
  { label: "Netflix", value: "netflix", url: "https://netflix.com/" },
];

export default function ComboboxLinks() {
  return (
    <Combobox items={companies} itemToStringLabel={(c) => c.label}>
      <ComboboxInput placeholder="Visit a company website" />
      <ComboboxContent>
        <ComboboxEmpty>No results found.</ComboboxEmpty>
        <ComboboxList>
          {(company: Company) => (
            <ComboboxItem
              key={company.value}
              value={company}
              render={
                <a
                  href={company.url}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              {company.label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
