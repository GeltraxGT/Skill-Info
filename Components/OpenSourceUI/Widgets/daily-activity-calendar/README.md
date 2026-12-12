# Daily Activity Calendar (`daily-activity-calendar`)

Month grid for the current month — today is highlighted in orange, with a short emerald streak on prior days. Pass activeDays or highlightDay to override.

- **Category:** Widgets
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/widgets/daily-activity-calendar-widget.tsx
- **Live catalog:** https://opensourceui.in/components/daily-activity-calendar
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `DailyActivityCalendarWidget`, `DailyActivityCalendarWidgetProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `daily-activity-calendar-widget.tsx` from this folder into
your project (upstream path `components/widgets/daily-activity-calendar-widget.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { DailyActivityCalendarWidget } from "@/components/widgets/daily-activity-calendar-widget";

<DailyActivityCalendarWidget activeDays={[12, 13, 14, 15, 16]} highlightDay={17} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
