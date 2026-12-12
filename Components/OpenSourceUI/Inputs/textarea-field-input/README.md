# Textarea Field Input (`textarea-field-input`)

Multiline field with live character count, max length guard, resize support, and the same label/hint/error pattern as text fields.

- **Category:** Inputs
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/inputs/textarea-field-input.tsx
- **Live catalog:** https://opensourceui.in/components/textarea-field-input
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `TextareaFieldInput`, `TextareaFieldInputProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `textarea-field-input.tsx` from this folder into
your project (upstream path `components/inputs/textarea-field-input.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { TextareaFieldInput } from "@/components/inputs/textarea-field-input";

<TextareaFieldInput label="Bio" maxLength={280} showCount value={bio} onChange={setBio} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
