# Segmented Control (`segmented-toggle-button`)

iOS segmented control — sliding white pill between Day, Week, and Month. Pass your own options array for view modes or filters.

- **Category:** Buttons
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/buttons/segmented-toggle-button.tsx
- **Live catalog:** https://opensourceui.in/components/segmented-toggle-button
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `SegmentedToggleButton`, `SegmentedToggleButtonProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `segmented-toggle-button.tsx` from this folder into
your project (upstream path `components/buttons/segmented-toggle-button.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { SegmentedToggleButton } from "@/components/buttons/segmented-toggle-button";

<SegmentedToggleButton options={["Day", "Week", "Month"]} onChange={(i, v) => {}} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
