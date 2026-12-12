# Event Countdown Card (`event-countdown-card`)

Live countdown to an event — days, hours, and minutes update every minute. Editorial typography, no ticker gimmicks.

- **Category:** Calender
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/calender/event-countdown-card.tsx
- **Live catalog:** https://opensourceui.in/components/event-countdown-card
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** none beyond React
- **Internal imports:** `@/lib/cn`
- **Exports:** `EventCountdownCard`, `EventCountdownCardProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `event-countdown-card.tsx` from this folder into
your project (upstream path `components/calender/event-countdown-card.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { EventCountdownCard } from "@/components/calender/event-countdown-card";

<EventCountdownCard title="Product launch" targetDate="2026-12-01T09:00:00" />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
