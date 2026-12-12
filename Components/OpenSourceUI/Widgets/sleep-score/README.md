# Sleep Score (`sleep-score`)

Sleep score in the DND face layout — sleeping mascot at the bottom, score and quality above, duration tucked below.

- **Category:** Widgets
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/widgets/sleep-score-widget.tsx
- **Live catalog:** https://opensourceui.in/components/sleep-score
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `SleepScoreWidget`, `SleepScoreWidgetProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `sleep-score-widget.tsx` from this folder into
your project (upstream path `components/widgets/sleep-score-widget.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { SleepScoreWidget } from "@/components/widgets/sleep-score-widget";

<SleepScoreWidget score={87} quality="Good" duration="7h 24m" />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
