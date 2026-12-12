# Analog Clock — Numeric (`analog-clock-numeric`)

Arabic numerals and a live second hand on a clean analog dial. Readable from across the room, still far from a default system clock.

- **Category:** Widgets
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/widgets/analog-clock-widget.tsx
- **Live catalog:** https://opensourceui.in/components/analog-clock-numeric
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `AnalogClockFaceVariant`, `AnalogClockWidget`, `AnalogClockWidgetProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `analog-clock-widget.tsx` from this folder into
your project (upstream path `components/widgets/analog-clock-widget.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { AnalogClockWidget } from "@/components/widgets/analog-clock-widget";

<AnalogClockWidget variant="numeric" />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
