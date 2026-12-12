# Calendar (`calendar`)

A calendar component that allows users to select a date or a range of dates.

- **Category:** Forms
- **Library:** shadcn-ui/ui (MIT)
- **Source:** https://github.com/shadcn-ui/ui/blob/c666d3cf934de461faf5ebfb24717cf06ab3bbd5/apps/v4/registry/new-york-v4/ui/calendar.tsx
- **Fetched:** 2026-12-12 at commit `c666d3cf934de461faf5ebfb24717cf06ab3bbd5`
- **npm dependencies:** `cn`, `lucide-react`, `react-day-picker`
- **Imports from this library:** `@/registry/new-york-v4/ui/button`
- **Exports:** `Calendar`, `CalendarDayButton`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add calendar
```

Or copy `calendar.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared `cn` helper (`_shared/lib/utils.ts`, backed by the `cn` package) and any sibling components named in the imports resolve in your project.

## Usage

From the upstream example `examples/calendar-demo.tsx` ([source](https://github.com/shadcn-ui/ui/blob/c666d3cf934de461faf5ebfb24717cf06ab3bbd5/apps/v4/registry/new-york-v4/examples/calendar-demo.tsx)):

```tsx
"use client"

import * as React from "react"

import { Calendar } from "@/registry/new-york-v4/ui/calendar"

export default function CalendarDemo() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())

  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      className="rounded-md border shadow-sm"
      captionLayout="dropdown"
    />
  )
}
```

5 upstream examples are in `examples/`: `calendar-demo.tsx`, `calendar-hijri.tsx`, `date-picker-demo.tsx`, `date-picker-with-presets.tsx`, `date-picker-with-range.tsx`.

## License

MIT, from [shadcn-ui/ui](https://github.com/shadcn-ui/ui). See `../../LICENSE-shadcn-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
