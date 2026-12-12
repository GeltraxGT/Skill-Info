# Calendar

A dependency-free calendar with a selected-day pill that glides from date to date, range support with a live hover preview band, and months that slide in the direction you navigate.

_Gliding selection pill & directional month slides_

- **Category:** Forms
- **Source:** https://easyui.site/components/calendar
- **Registry:** https://easyui.site/r/calendar.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/calendar.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-10-11
- **Badges:** Layout Springs, Keyboard Friendly, Light & Dark, Zero Dependencies

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/calendar
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/calendar.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `calendar.tsx` | `src/components/ui/calendar.tsx` | `components/ui/calendar.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Selected day is one pill that springs between dates; range mode glides start and end pills separately
- Live hover preview band while picking a range
- Months slide in the navigation direction; fixed height so nothing jumps between months
- Single + range modes, min/max dates, and custom isDateDisabled
- Full keyboard navigation: arrows, Home/End, PageUp/PageDown (Shift = year)
- No date library — pure Intl + Date helpers

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `mode` | `'single' \| 'range'` | `'single'` | Selection mode |
| `value` | `Date \| null \| DateRange` | `undefined` | Controlled selected date or range |
| `defaultValue` | `Date \| null \| DateRange` | `null` | Initial selection (uncontrolled) |
| `onChange` | `(date: Date \| null) => void \| (range: DateRange) => void` | `undefined` | Selection change callback |
| `defaultMonth` | `Date` | `undefined` | Month shown initially |
| `minDate` | `Date` | `undefined` | Earliest selectable date |
| `maxDate` | `Date` | `undefined` | Latest selectable date |
| `isDateDisabled` | `(date: Date) => boolean` | `undefined` | Predicate to disable specific dates |
| `weekStartsOn` | `0 \| 1` | `0` | First day of the week (0 = Sunday, 1 = Monday) |
| `locale` | `string` | `undefined` | BCP 47 locale for formatting |
| `className` | `string` | `undefined` | Additional class for the root |

## Accessibility

- role="grid" with labeled rows and cells; aria-selected on picked days
- Full keyboard navigation with roving tabIndex and aria-live month announcements
- Disabled dates expose aria-disabled and skip selection

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { Calendar, type DateRange } from "@/components/ui/calendar";

// single
const [date, setDate] = React.useState<Date | null>(null);
<Calendar value={date} onChange={setDate} />

// range
const [range, setRange] = React.useState<DateRange>({ from: null, to: null });
<Calendar mode="range" value={range} onChange={setRange} />

// limits
<Calendar minDate={new Date()} isDateDisabled={(d) => d.getDay() === 0} weekStartsOn={1} />
```
