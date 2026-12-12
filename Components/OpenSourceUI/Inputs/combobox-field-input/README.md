# Combobox Field Input (`combobox-field-input`)

Searchable combobox with filtered listbox, keyboard navigation, click-outside close, and hidden field for form posts.

- **Category:** Inputs
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/inputs/combobox-field-input.tsx
- **Live catalog:** https://opensourceui.in/components/combobox-field-input
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `ComboboxFieldInput`, `ComboboxFieldInputProps`, `ComboboxFieldOption`

## Install

OpenSourceUI is copy-paste, not a package: copy `combobox-field-input.tsx` from this folder into
your project (upstream path `components/inputs/combobox-field-input.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { ComboboxFieldInput } from "@/components/inputs/combobox-field-input";

<ComboboxFieldInput label="City" options={cities} value={city} onValueChange={setCity} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
