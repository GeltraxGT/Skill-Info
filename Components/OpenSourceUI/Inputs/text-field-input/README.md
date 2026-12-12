# Text Field Input (`text-field-input`)

Standard labeled text field with hint and error states. Supports all native input types, required marker, disabled, and full a11y wiring.

- **Category:** Inputs
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/inputs/text-field-input.tsx
- **Live catalog:** https://opensourceui.in/components/text-field-input
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `TextFieldInput`, `TextFieldInputProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `text-field-input.tsx` from this folder into
your project (upstream path `components/inputs/text-field-input.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { TextFieldInput } from "@/components/inputs/text-field-input";

<TextFieldInput label="Email" type="email" required error={!valid} errorMessage="Invalid email." />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
