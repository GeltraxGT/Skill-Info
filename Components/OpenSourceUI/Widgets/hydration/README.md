# Hydration (`hydration`)

Tall bottle card — count at the top, water level rises inside a simple bottle outline. Tap to log a glass.

- **Category:** Widgets
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/widgets/hydration-widget.tsx
- **Live catalog:** https://opensourceui.in/components/hydration
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `HydrationWidget`, `HydrationWidgetProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `hydration-widget.tsx` from this folder into
your project (upstream path `components/widgets/hydration-widget.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { HydrationWidget } from "@/components/widgets/hydration-widget";

<HydrationWidget glasses={5} goal={8} label="glasses" />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
