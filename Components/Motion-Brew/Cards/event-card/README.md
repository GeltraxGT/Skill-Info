# EventCard (`event-card`)

A minimal white card with the details of one event: a small kind line over the title, then the date and a time whose clock hands sweep round to the start when the card comes into view. Guests sit in a stack that fans out on hover with a name under each face, and the dashed plus adds a guest who pops in while the counts roll. The description fades out under its last line and Show more unfolds the rest. The action row pairs an ink Join button, whose arrow slides through on hover, with round tools drawn in GSAP: the copy sheets slide apart and swap to a check, the pencil rocks and draws a line, and the bin lifts its lid, then widens into a red Delete pill to confirm and leaves an Undo row. Everything rises in one row after another when the card scrolls into view.

- **Category:** Cards
- **Trigger:** hover and press (plus in view). Every tool has a label, results are announced in a polite live region, and reduced motion swaps the movement for fades.
- **Engine:** Motion + GSAP
- **npm packages:** @gsap/react, clsx, gsap, lucide-react, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/event-card
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `event-card.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i @gsap/react clsx gsap lucide-react motion tailwind-merge
```

## Usage

```tsx
import { EventCard } from "@/components/event-card";

export default function Page() {
  return (
    <EventCard
      title="Product demo"
      start={new Date("2026-01-09T13:30")}
      end={new Date("2026-01-09T15:30")}
      guests={guests}
      onJoin={() => joinCall()}
      onEdit={() => openEditor()}
      onDelete={() => deleteEvent()}
    />
  );
}
```

## Props

| Prop        | Type                          | Default             |                                                    |
| ----------- | ----------------------------- | ------------------- | -------------------------------------------------- |
| `title`     | `string`                      | `"Product demo"`    | Event title                                        |
| `start`     | `Date`                        | a Friday at 1:30 PM | When it starts                                     |
| `end`       | `Date`                        | two hours later     | When it ends                                       |
| `guests`    | `{ name; avatar?; going? }[]` | six guests          | People invited; `going: false` marks them awaiting |
| `about`     | `string[]`                    | three paragraphs    | What the event is about, one string per paragraph  |
| `locale`    | `string`                      | `"en-US"`           | Locale for the date and time                       |
| `onEdit`    | `() => void`                  |                     | Called by the pencil                               |
| `onDelete`  | `() => void`                  |                     | Called once delete is confirmed                    |
| `onInvite`  | `() => void`                  | adds a sample guest | Called by the plus                                 |
| `kind`      | `string`                      | `\"Video call\"`    | What kind of event it is, shown over the title     |
| `cta`       | `string`                      | `\"Join call\"`     | Main button label                                  |
| `onJoin`    | `() => void`                  |                     | Called by the main button                          |
| `className` | `string`                      |                     | Size and shape of the card                         |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
