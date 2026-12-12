# BookingCard (`booking-card`)

A white booking card for a trial class, a demo call or any slot someone reserves. A month pill beside the title names the month in view and opens a small menu of months that glides the strip to the one you pick. A strip of upcoming days scrolls sideways, and the pill follows it; picking a day glides an ink pill to it on a spring and centers it, and the times for that day unfold below with their own sliding pill. The full-width button wakes up once a day and a time are chosen: its label rolls to the chosen slot and the arrow slides through on hover. A press runs a short spinner, then the button turns green and draws a check, and the whole card becomes the confirmation: a green scalloped seal spins in on a GSAP timeline, draws its check and bursts sparks, the date and time tiles rise in with a clock whose hands sweep to the booked time, and the add to calendar button flips its icon to a check. Change goes back to the picker with the slot kept. Days and times that are taken stay visible, struck through, and can't be picked.

- **Category:** Cards
- **Trigger:** press. Dates and times are radio groups that move with the arrow keys and skip what is taken, and every change is announced in a polite live region. Reduced motion swaps the glides for fades.
- **Engine:** Motion + GSAP
- **npm packages:** @gsap/react, clsx, gsap, lucide-react, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/booking-card
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `booking-card.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i @gsap/react clsx gsap lucide-react motion tailwind-merge
```

## Usage

```tsx
import { BookingCard } from "@/components/booking-card";

export default function Page() {
  return (
    <BookingCard
      title="Book a free trial"
      days={45}
      times={["09:00", "10:30", "13:00", "15:30", "18:00"]}
      onBook={({ date, time }) =>
        fetch("/api/book", {
          method: "POST",
          body: JSON.stringify({ date, time }),
        })
      }
    />
  );
}
```

## Props

| Prop              | Type                                  | Default               |                                                                                                  |
| ----------------- | ------------------------------------- | --------------------- | ------------------------------------------------------------------------------------------------ |
| `title`           | `string`                              | `"Book a free trial"` | Card title                                                                                       |
| `subtitle`        | `string`                              | a short line          | Line under the title                                                                             |
| `start`           | `Date`                                | today                 | First day in the strip                                                                           |
| `days`            | `number`                              | `45`                  | How many days the strip shows                                                                    |
| `times`           | `string[]`                            | five slots            | Times offered each day                                                                           |
| `isUnavailable`   | `(date) => boolean`                   | Sundays               | Days that can't be booked                                                                        |
| `takenTimes`      | `(date) => string[]`                  | a few per day         | Times already taken on a day                                                                     |
| `cta`             | `string`                              | `"Book a trial"`      | Button label                                                                                     |
| `doneTitle`       | `string`                              | `"You're booked"`     | Heading on the confirmation                                                                      |
| `doneText`        | `string`                              | a short line          | Line under the confirmation heading                                                              |
| `onAddToCalendar` | `({ date, time }) => void`            |                       | Called by the add to calendar button                                                             |
| `onBook`          | `({ date, time }) => void \| Promise` |                       | Called on press; a promise holds the spinner until it settles, a rejection returns to the picker |
| `className`       | `string`                              |                       | Size and shape of the card                                                                       |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
