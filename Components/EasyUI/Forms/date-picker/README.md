# Date Picker

A date picker (and date range picker) whose popover pops from the trigger edge with a spring, flips above when there is no room below, lands the selection pill, then closes and hands focus back to the trigger.

_Origin-aware popover with a spring landing_

- **Category:** Forms
- **Source:** https://easyui.site/components/date-picker
- **Registry:** https://easyui.site/r/date-picker.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/date-picker.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-10-11
- **Badges:** Spring In, Flip Up, Keyboard Friendly, Light & Dark

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/date-picker
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/date-picker.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `date-picker.tsx` | `src/components/ui/date-picker.tsx` | `components/ui/date-picker.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `calendar.tsx` | `src/components/ui/calendar.tsx` | `components/ui/calendar.tsx` | registry:ui |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Popover scales from the trigger edge with a spring and flips above when space is tight
- Single date + date range pickers share the same Calendar underneath
- Selection pill lands before the popover closes, then focus returns to the trigger
- Esc and outside-click close; controlled or uncontrolled value
- Supports all Calendar options: minDate, maxDate, isDateDisabled, weekStartsOn, locale

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `Date \| null \| DateRange` | `undefined` | Controlled selected value |
| `defaultValue` | `Date \| null \| DateRange` | `null` | Initial value (uncontrolled) |
| `onChange` | `(date: Date \| null) => void \| (range: DateRange) => void` | `undefined` | Selection change callback |
| `placeholder` | `string` | `'Pick a date' / 'Pick a range'` | Trigger placeholder text |
| `align` | `'start' \| 'end'` | `'start'` | Popover alignment relative to the trigger |
| `side` | `'bottom' \| 'top' \| 'auto'` | `'auto'` | Popover placement; 'auto' opens downward on mobile and flips on desktop when tight |
| `disabled` | `boolean` | `false` | Disables the trigger |
| `className` | `string` | `undefined` | Additional class for the wrapper (set width, e.g. w-80) |

## Accessibility

- Trigger has aria-haspopup="dialog" and aria-expanded
- Popover closes on Escape and returns focus to the trigger
- Calendar inside is fully keyboard navigable

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { DatePicker, DateRangePicker } from "@/components/ui/date-picker";

<DatePicker value={date} onChange={setDate} placeholder="Due date" minDate={new Date()} />

<DateRangePicker value={range} onChange={setRange} />
```
