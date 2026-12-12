# Event Ticket (`event-ticket`)

Perforated event ticket with a cover-image date block and VIP pass details on the right. Concert, conference, or launch night — same component.

- **Category:** Event
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/event/event-ticket-card.tsx
- **Live catalog:** https://opensourceui.in/components/event-ticket
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`, `next`
- **Internal imports:** `@/lib/cn`
- **Exports:** `EventTicketCard`, `EventTicketCardProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `event-ticket-card.tsx` from this folder into
your project (upstream path `components/event/event-ticket-card.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { EventTicketCard } from "@/components/event/event-ticket-card";

<EventTicketCard />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
