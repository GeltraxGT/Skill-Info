# Month Picker Calendar (`month-picker-calendar`)

Full month picker with prev/next navigation — tap any day to select it, today gets a quiet ring.

- **Category:** Calender
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/calender/month-picker-calendar.tsx
- **Live catalog:** https://opensourceui.in/components/month-picker-calendar
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `MonthPickerCalendar`, `MonthPickerCalendarProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `month-picker-calendar.tsx` from this folder into
your project (upstream path `components/calender/month-picker-calendar.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { MonthPickerCalendar } from "@/components/calender/month-picker-calendar";

<MonthPickerCalendar onSelect={(date) => console.log(date)} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
