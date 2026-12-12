# Week Strip Calendar (`week-strip-calendar`)

Horizontal week strip for booking and scheduling apps — arrow through weeks, tap a day to select.

- **Category:** Calender
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/calender/week-strip-calendar.tsx
- **Live catalog:** https://opensourceui.in/components/week-strip-calendar
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `WeekStripCalendar`, `WeekStripCalendarProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `week-strip-calendar.tsx` from this folder into
your project (upstream path `components/calender/week-strip-calendar.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { WeekStripCalendar } from "@/components/calender/week-strip-calendar";

<WeekStripCalendar onSelect={(date) => {}} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
