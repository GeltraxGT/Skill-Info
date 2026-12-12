# Phone Field Input (`phone-field-input`)

Phone field with dial-code prefix and live US-style formatting. Returns raw digits via onChange for validation and API calls.

- **Category:** Inputs
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/inputs/phone-field-input.tsx
- **Live catalog:** https://opensourceui.in/components/phone-field-input
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `PhoneFieldInput`, `PhoneFieldInputProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `phone-field-input.tsx` from this folder into
your project (upstream path `components/inputs/phone-field-input.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { PhoneFieldInput } from "@/components/inputs/phone-field-input";

<PhoneFieldInput dialCode="+44" required onChange={(digits) => setPhone(digits)} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
