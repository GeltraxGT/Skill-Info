# RecapCard (`recap-card`)

A white summary card that reads like a sentence. The period's numbers sit inline in soft gray chips, each with an animated icon, and count up from zero when the card scrolls into view while their icons play once. Below, a row of round milestone badges pops in one after another on a spring: earned ones carry their icon in ink with a small check, and a badge still in reach shows a ring filling to how close it is. Hover or focus a badge and it lifts, its disc turns to ink and its icon plays, and a dark note on how it was earned grows up out of the disc like liquid: a column rises, spreads into the note and stays joined to the disc by soft curves, then drains back when you move away. A full width button at the bottom slides its arrow on hover.

- **Category:** Cards
- **Trigger:** in view, then hover, focus and press. Badges are buttons, so Tab opens their notes like a hover; the sentence is read out with its final numbers, and reduced motion shows the final state at once.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/recap-card
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `recap-card.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { RecapCard } from "@/components/recap-card";

const parts = [
  "This month you wrote ",
  { value: 12480, suffix: " words", icon: "words" },
  ", ",
  { value: 18, suffix: "% more", icon: "trend" },
  " than in October.",
] as const;

const badges = [
  { label: "Early riser", icon: "sun", note: "Wrote before 8 am on 10 mornings" },
  { label: "Night owl", icon: "moon", note: "4 of 7 late sessions", progress: 4 / 7 },
] as const;

export default function Page() {
  return <RecapCard title="Your month in words" period="November" parts={[...parts]} badges={[...badges]} />;
}
```

## Props

| Prop          | Type                                         | Default               |                                                              |
| ------------- | -------------------------------------------- | --------------------- | ------------------------------------------------------------ |
| `title`       | `string`                                     | `"Your month in words"` | Card title                                                 |
| `period`      | `string \| null`                             | `"November"`          | Chip by the title; `null` hides it                           |
| `parts`       | `(string \| { value; decimals?; prefix?; suffix?; icon? })[]` | a writing recap | The sentence; stats count up in chips                 |
| `badges`      | `{ label; icon; note; progress? }[]`         | four writing milestones | Left to right; `progress` below 1 shows a ring             |
| `actionLabel` | `string \| null`                             | `"View full recap"`   | Button label; `null` hides the button                        |
| `href`        | `string`                                     |                       | Makes the button a link                                      |
| `onAction`    | `() => void`                                 |                       | Called when the button is pressed                            |
| `className`   | `string`                                     |                       | Placement                                                    |

Icons: `words`, `trend`, `streak`, `time`, `spark`, `sun`, `moon`, `feather`.

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
