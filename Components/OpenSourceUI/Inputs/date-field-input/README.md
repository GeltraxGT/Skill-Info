# Date Field Input (`date-field-input`)

Custom calendar popover with month navigation, today shortcut, min/max limits, and styled day grid — no native browser picker.

- **Category:** Inputs
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/inputs/date-field-input.tsx
- **Live catalog:** https://opensourceui.in/components/date-field-input
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `DateFieldInput`, `DateFieldInputProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `date-field-input.tsx` from this folder into
your project (upstream path `components/inputs/date-field-input.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { DateFieldInput } from "@/components/inputs/date-field-input";

<DateFieldInput label="Start date" required min="2026-01-01" value={date} onValueChange={setDate} name="start-date" />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
