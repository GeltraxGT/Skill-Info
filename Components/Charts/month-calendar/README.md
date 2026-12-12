# MonthCalendar (`month-calendar`)

A white month calendar. A soft gray disc follows the pointer from day to day, and picking a day springs an ink disc to it. The arrows slide the month sideways in the direction you travel, with the month name rolling the same way and a touch of blur on the move; the arrow nudges toward its side on hover. Days with events carry a small dot, today wears a thin ring, and days from the months around it sit faded at the edges; picking one of those turns to its month.

- **Category:** Charts
- **Trigger:** hover and press. The grid works like a calendar with the keyboard: arrows move by day and week, Page Up and Page Down by month, Home and End to the ends of the week. The month name is announced as it changes, and reduced motion swaps the slides for fades.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/month-calendar
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `month-calendar.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { MonthCalendar } from "@/components/month-calendar";

export default function Page() {
  const [day, setDay] = useState(new Date());
  return <MonthCalendar value={day} onChange={setDay} events={eventDates} />;
}
```

## Props

| Prop           | Type                   | Default               |                                                              |
| -------------- | ---------------------- | --------------------- | ------------------------------------------------------------ |
| `value`        | `Date`                 |                       | The selected day; leave out to let the calendar keep its own |
| `defaultValue` | `Date`                 | today                 | The day selected at first                                    |
| `onChange`     | `(date: Date) => void` |                       | Called with the picked day                                   |
| `events`       | `Date[]`               | a few days this month | Days that get an event dot                                   |
| `weekStartsOn` | `0 \| 1`               | `1`                   | First day of the week, Sunday or Monday                      |
| `locale`       | `string`               | `"en-US"`             | Locale for month and weekday names                           |
| `className`    | `string`               |                       | Size and shape of the card                                   |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
