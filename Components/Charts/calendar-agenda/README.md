# CalendarAgenda (`calendar-agenda`)

A day planner card: a week strip on top and the chosen day's events below, each with its time, length and a colored bar. Swipe a row left to mark it done: the row slides off a green Done waiting underneath; tap it or swipe far, and the title is struck through while confetti rises from across the row and floats up out of the card. Swiping a done row left offers Undo. Swipe a row right to delete it: the row slides off a red Delete underneath, and the rows below slide up to close the gap. Picking another day slides the selection pill across and swaps the list with a soft blur, and the header counts what is left.

- **Category:** Charts
- **Trigger:** drag (plus press and keys). Rows are real list items: Enter or Space marks done, Delete or Backspace removes, and every change is announced politely. Reduced motion keeps every action but skips the travel and the confetti.
- **Engine:** Motion
- **npm packages:** clsx, lucide-react, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/calendar-agenda
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `calendar-agenda.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx lucide-react motion tailwind-merge
```

## Usage

```tsx
import { CalendarAgenda } from "@/components/calendar-agenda";

export default function Page() {
  return (
    <CalendarAgenda
      defaultDay={0}
      days={[
        {
          label: "Mon",
          date: 10,
          title: "Today",
          subtitle: "Monday, 10 November",
          events: [
            { id: "a", time: "10:00", length: "1h", title: "Design review", meta: "4 people · Zoom", color: "#d6498f", tag: "in 19 min" },
            { id: "b", time: "16:00", length: "30m", title: "30 min walk", meta: "From the office" },
          ],
        },
      ]}
      onToggle={(event, done) => save(event.id, { done })}
      onDelete={(event) => remove(event.id)}
    />
  );
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `days` | `{ label; date; title; subtitle?; events }[]` | a sample week | The week |
| `defaultDay` | `number` | `1` | Index of the day shown first |
| `confetti` | `boolean` | `true` | Confetti when an event is marked done |
| `onToggle` | `(event, done) => void` | | An event was marked done or reopened |
| `onDelete` | `(event) => void` | | An event was deleted |
| `onAdd` | `() => void` | | The round add button |
| `className` | `string` | | Classes on the card |

Each event is `{ id, time, length?, title, meta?, color?, tag?, free?, done? }`. `free` shows a muted slot with no actions; `tag` shows a small status pill.

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
