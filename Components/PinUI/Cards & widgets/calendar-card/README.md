# Calendar

A month card where the selected day glides from date to date.

- **Type:** component
- **Category:** Cards & widgets
- **Source:** https://pinui.xyz/components/calendar-card
- **Registry:** https://www.pinui.xyz/r/calendar-card.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/calendar-card.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `CalendarCard.tsx` | `components/pinui/CalendarCard.tsx` | `components/pinui/CalendarCard.tsx` |
| `calendar-card.css` | `components/pinui/calendar-card.css` | `components/pinui/calendar-card.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { CalendarCard } from "@/components/pinui/CalendarCard";

export default function CalendarCardDemo() {
  return <CalendarCard />;
}
```
