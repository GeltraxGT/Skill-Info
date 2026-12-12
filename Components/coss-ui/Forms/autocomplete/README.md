# Autocomplete (`autocomplete`)

An input that suggests options as you type.

- **Category:** Forms
- **Library:** cosscom/ui (MIT)
- **Source:** https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/packages/ui/src/components/autocomplete.tsx
- **Fetched:** 2026-12-12 at commit `30e2d2bc4fdfa71087dd9d14cb309323023e7fd2`
- **npm dependencies:** `@base-ui/react`, `lucide-react`
- **Imports from this library:** `@coss/ui/components/input`, `@coss/ui/components/scroll-area`, `@coss/ui/lib/utils`
- **Exports:** `Autocomplete`, `AutocompleteInput`, `AutocompletePopup`, `AutocompleteItem`, `AutocompleteSeparator`, `AutocompleteGroup`, `AutocompleteGroupLabel`, `AutocompleteEmpty`, `AutocompleteRow`, `AutocompleteValue`, `AutocompleteList`, `AutocompleteClear`, `AutocompleteStatus`, `AutocompleteCollection`, `AutocompleteTrigger`, `useAutocompleteFilter`, `AutocompletePrimitive`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @coss/autocomplete
```

Or copy `autocomplete.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared files in `_shared/` (the `cn` helper in `_shared/lib/utils.ts`, composer/chat hooks and lib files, and the theme in `_shared/styles/globals.css`) resolve where the `@coss/ui/...` imports expect them.

## Usage

From the upstream example `examples/p-autocomplete-1.tsx` ([source](https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/apps/ui/registry/default/particles/p-autocomplete-1.tsx)):

```tsx
"use client";

import {
  Autocomplete,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
} from "@/registry/default/ui/autocomplete";

const items = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Orange", value: "orange" },
  { label: "Grape", value: "grape" },
  { label: "Strawberry", value: "strawberry" },
  { label: "Mango", value: "mango" },
  { label: "Pineapple", value: "pineapple" },
  { label: "Kiwi", value: "kiwi" },
  { label: "Peach", value: "peach" },
  { label: "Pear", value: "pear" },
];

export default function Particle() {
  return (
    <Autocomplete items={items}>
      <AutocompleteInput
        aria-label="Search items"
        placeholder="Search items…"
      />
      <AutocompletePopup>
        <AutocompleteEmpty>No items found.</AutocompleteEmpty>
        <AutocompleteList>
          {(item) => (
            <AutocompleteItem key={item.value} value={item}>
              {item.label}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompletePopup>
    </Autocomplete>
  );
}
```

16 upstream examples are in `examples/`: `p-autocomplete-1.tsx`, `p-autocomplete-10.tsx`, `p-autocomplete-11.tsx`, `p-autocomplete-12.tsx`, `p-autocomplete-13.tsx`, `p-autocomplete-14.tsx`, `p-autocomplete-15.tsx`, `p-autocomplete-16.tsx`, `p-autocomplete-2.tsx`, `p-autocomplete-3.tsx`, `p-autocomplete-4.tsx`, `p-autocomplete-5.tsx`, `p-autocomplete-6.tsx`, `p-autocomplete-7.tsx`, `p-autocomplete-8.tsx`, `p-autocomplete-9.tsx`.

## License

MIT, from [cosscom/ui](https://github.com/cosscom/ui). See `../../LICENSE-coss-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
