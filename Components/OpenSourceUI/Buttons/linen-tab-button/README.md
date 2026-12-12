# Linen Tab (`linen-tab-button`)

Woven linen tab with dashed stitch borders and a soft fold sheen — warm, editorial, and understated.

- **Category:** Buttons
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/buttons/linen-tab-button.tsx
- **Live catalog:** https://opensourceui.in/components/linen-tab-button
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `LinenTabButton`, `LinenTabButtonProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `linen-tab-button.tsx` from this folder into
your project (upstream path `components/buttons/linen-tab-button.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { LinenTabButton } from "@/components/buttons/linen-tab-button";

<LinenTabButton>View details</LinenTabButton>
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
