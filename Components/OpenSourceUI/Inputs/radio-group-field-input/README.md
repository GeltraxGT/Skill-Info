# Radio Group Field Input (`radio-group-field-input`)

Card-style radio group for checkout and settings flows. Vertical or horizontal layout, descriptions, and arrow-key navigation.

- **Category:** Inputs
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/inputs/radio-group-field-input.tsx
- **Live catalog:** https://opensourceui.in/components/radio-group-field-input
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `RadioGroupFieldInput`, `RadioGroupFieldInputProps`, `RadioGroupFieldOption`

## Install

OpenSourceUI is copy-paste, not a package: copy `radio-group-field-input.tsx` from this folder into
your project (upstream path `components/inputs/radio-group-field-input.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { RadioGroupFieldInput } from "@/components/inputs/radio-group-field-input";

<RadioGroupFieldInput name="payment" value={method} onValueChange={setMethod} options={methods} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
