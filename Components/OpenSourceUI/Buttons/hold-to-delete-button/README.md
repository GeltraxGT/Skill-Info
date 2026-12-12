# Hold to Delete (`hold-to-delete-button`)

Press and hold as a fill sweeps across; release early to cancel, hold to the end to delete. Prevents accidental destructive taps.

- **Category:** Buttons
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/buttons/hold-to-delete-button.tsx
- **Live catalog:** https://opensourceui.in/components/hold-to-delete-button
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `HoldToDeleteButton`, `HoldToDeleteButtonProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `hold-to-delete-button.tsx` from this folder into
your project (upstream path `components/buttons/hold-to-delete-button.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { HoldToDeleteButton } from "@/components/buttons/hold-to-delete-button";

<HoldToDeleteButton holdMs={1100} onHoldComplete={handleDelete} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
