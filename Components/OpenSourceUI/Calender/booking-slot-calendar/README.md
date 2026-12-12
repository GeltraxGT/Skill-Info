# Booking Slot Calendar (`booking-slot-calendar`)

Appointment booking flow — week strip on top, time slots below. Unavailable slots are crossed out, tap to book.

- **Category:** Calender
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/calender/booking-slot-calendar.tsx
- **Live catalog:** https://opensourceui.in/components/booking-slot-calendar
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `BookingSlotCalendar`, `BookingSlotCalendarProps`, `GoogleCalendarIcon`

## Install

OpenSourceUI is copy-paste, not a package: copy `booking-slot-calendar.tsx` from this folder into
your project (upstream path `components/calender/booking-slot-calendar.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { BookingSlotCalendar } from "@/components/calender/booking-slot-calendar";

<BookingSlotCalendar onBook={(date, slot) => {}} />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
