# Checkbox Field Input (`checkbox-field-input`)

Accessible checkbox with custom mark, inline label, hint, and error. Controlled or uncontrolled checked state.

- **Category:** Inputs
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/inputs/checkbox-field-input.tsx
- **Live catalog:** https://opensourceui.in/components/checkbox-field-input
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `CheckboxFieldInput`, `CheckboxFieldInputProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `checkbox-field-input.tsx` from this folder into
your project (upstream path `components/inputs/checkbox-field-input.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { CheckboxFieldInput } from "@/components/inputs/checkbox-field-input";

<CheckboxFieldInput required checked={accepted} onCheckedChange={setAccepted} error={!accepted} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
