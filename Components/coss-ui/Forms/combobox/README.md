# Combobox (`combobox`)

An input combined with a list of predefined items to select.

- **Category:** Forms
- **Library:** cosscom/ui (MIT)
- **Source:** https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/packages/ui/src/components/combobox.tsx
- **Fetched:** 2026-12-12 at commit `30e2d2bc4fdfa71087dd9d14cb309323023e7fd2`
- **npm dependencies:** `@base-ui/react`, `lucide-react`
- **Imports from this library:** `@coss/ui/components/input`, `@coss/ui/components/scroll-area`, `@coss/ui/lib/utils`
- **Exports:** `ComboboxContext`, `Combobox`, `ComboboxChipsInput`, `ComboboxInput`, `ComboboxTrigger`, `ComboboxPopup`, `ComboboxItem`, `ComboboxSeparator`, `ComboboxGroup`, `ComboboxGroupLabel`, `ComboboxEmpty`, `ComboboxRow`, `ComboboxValue`, `ComboboxList`, `ComboboxClear`, `ComboboxStatus`, `ComboboxCollection`, `ComboboxChips`, `ComboboxChip`, `ComboboxChipRemove`, `createComboboxItems`, `useComboboxFilter`, `ComboboxPrimitive`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @coss/combobox
```

Or copy `combobox.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared files in `_shared/` (the `cn` helper in `_shared/lib/utils.ts`, composer/chat hooks and lib files, and the theme in `_shared/styles/globals.css`) resolve where the `@coss/ui/...` imports expect them.

## Usage

From the upstream example `examples/p-combobox-1.tsx` ([source](https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/apps/ui/registry/default/particles/p-combobox-1.tsx)):

```tsx
"use client";

import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
} from "@/registry/default/ui/combobox";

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
    <Combobox items={items}>
      <ComboboxInput aria-label="Select a item" placeholder="Select a item…" />
      <ComboboxPopup>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(item) => (
            <ComboboxItem key={item.value} value={item}>
              {item.label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxPopup>
    </Combobox>
  );
}
```

20 upstream examples are in `examples/`: `p-combobox-1.tsx`, `p-combobox-10.tsx`, `p-combobox-11.tsx`, `p-combobox-12.tsx`, `p-combobox-13.tsx`, `p-combobox-14.tsx`, `p-combobox-15.tsx`, `p-combobox-16.tsx`, `p-combobox-17.tsx`, `p-combobox-18.tsx`, `p-combobox-19.tsx`, `p-combobox-2.tsx`, `p-combobox-20.tsx`, `p-combobox-3.tsx`, `p-combobox-4.tsx`, `p-combobox-5.tsx`, `p-combobox-6.tsx`, `p-combobox-7.tsx`, `p-combobox-8.tsx`, `p-combobox-9.tsx`.

## License

MIT, from [cosscom/ui](https://github.com/cosscom/ui). See `../../LICENSE-coss-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
