# Password Field Input (`password-field-input`)

Password input with show/hide toggle, hint text, and error state. Keeps autocomplete defaults and accessible visibility control.

- **Category:** Inputs
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/inputs/password-field-input.tsx
- **Live catalog:** https://opensourceui.in/components/password-field-input
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `PasswordFieldInput`, `PasswordFieldInputProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `password-field-input.tsx` from this folder into
your project (upstream path `components/inputs/password-field-input.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { PasswordFieldInput } from "@/components/inputs/password-field-input";

<PasswordFieldInput label="Password" required autoComplete="new-password" error={weak} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
