# Compass (`compass`)

A compass dial with labeled directions and a needle that follows device tilt. Pass a heading prop or let the browser handle orientation.

- **Category:** Widgets
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/widgets/compass-widget.tsx
- **Live catalog:** https://opensourceui.in/components/compass
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `CompassWidget`, `CompassWidgetProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `compass-widget.tsx` from this folder into
your project (upstream path `components/widgets/compass-widget.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { CompassWidget } from "@/components/widgets/compass-widget";

<CompassWidget heading={45} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
