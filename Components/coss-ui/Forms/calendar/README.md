# Calendar (`calendar`)

A date picker component with range and multi-select support.

- **Category:** Forms
- **Library:** cosscom/ui (MIT)
- **Source:** https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/packages/ui/src/components/calendar.tsx
- **Fetched:** 2026-12-12 at commit `30e2d2bc4fdfa71087dd9d14cb309323023e7fd2`
- **npm dependencies:** `@daypicker/react`, `lucide-react`
- **Imports from this library:** `@coss/ui/lib/utils`
- **Exports:** `Calendar`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @coss/calendar
```

Or copy `calendar.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared files in `_shared/` (the `cn` helper in `_shared/lib/utils.ts`, composer/chat hooks and lib files, and the theme in `_shared/styles/globals.css`) resolve where the `@coss/ui/...` imports expect them.

## Usage

From the upstream example `examples/p-calendar-1.tsx` ([source](https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/apps/ui/registry/default/particles/p-calendar-1.tsx)):

```tsx
"use client";

import * as React from "react";
import { Calendar } from "@/registry/default/ui/calendar";

export default function Particle() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());

  return <Calendar mode="single" onSelect={setDate} selected={date} />;
}
```

34 upstream examples are in `examples/`: `p-calendar-1.tsx`, `p-calendar-10.tsx`, `p-calendar-11.tsx`, `p-calendar-12.tsx`, `p-calendar-13.tsx`, `p-calendar-14.tsx`, `p-calendar-15.tsx`, `p-calendar-16.tsx`, `p-calendar-17.tsx`, `p-calendar-18.tsx`, `p-calendar-19.tsx`, `p-calendar-2.tsx`, `p-calendar-20.tsx`, `p-calendar-21.tsx`, `p-calendar-22.tsx`, `p-calendar-23.tsx`, `p-calendar-24.tsx`, `p-calendar-25.tsx`, `p-calendar-3.tsx`, `p-calendar-4.tsx`, `p-calendar-5.tsx`, `p-calendar-6.tsx`, `p-calendar-7.tsx`, `p-calendar-8.tsx`, `p-calendar-9.tsx`, `p-date-picker-1.tsx`, `p-date-picker-2.tsx`, `p-date-picker-3.tsx`, `p-date-picker-4.tsx`, `p-date-picker-5.tsx`, `p-date-picker-6.tsx`, `p-date-picker-7.tsx`, `p-date-picker-8.tsx`, `p-date-picker-9.tsx`.

## License

MIT, from [cosscom/ui](https://github.com/cosscom/ui). See `../../LICENSE-coss-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
