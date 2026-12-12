# ScoreCard (`score-card`)

A white chart card with a big score and a few pill bars. When it scrolls into view the bars grow in from the left one after another, springing a little past their mark, while the score counts up from zero with a light motion blur. Each bar has its own colour, a light tint at rest. Hover or focus a bar and it fills with its full colour and a quick sheen, the others dim, and the score rolls to that bar's share while the caption names it; move away and it rolls back. Pass new bars and each one glides to its new length while the score counts to the new number.

- **Category:** Cards
- **Trigger:** in view, then hover, press and keys. Bars are buttons, so Tab focuses them like a hover. The score is announced in a polite live region, and reduced motion shows the final state at once.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/score-card
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `score-card.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { ScoreCard } from "@/components/score-card";

const bars = [
  { label: "Sleep", value: 16, max: 20 },
  { label: "Activity", value: 18, max: 20 },
  { label: "Nutrition", value: 19, max: 20 },
];

export default function Page() {
  return <ScoreCard title="Health score" bars={bars} change={4.1} period="month" />;
}
```

## Props

| Prop        | Type                       | Default                     |                                                    |
| ----------- | -------------------------- | --------------------------- | -------------------------------------------------- |
| `title`     | `string`                   | `"Health score"`            | Card title                                         |
| `avatar`    | `string \| null`           | a portrait                  | Avatar in the corner; `null` hides it              |
| `bars`      | `{ label; value; max; color? }[]` | Sleep, Activity, Nutrition | Bars top to bottom; colours default to violet, blue, green; the last one sits in full colour |
| `change`    | `number \| null`           | `4.1`                       | Change in points, shown as a chip; `null` hides it |
| `period`    | `string`                   | `"month"`                   | Named in the caption, as in "Overall this month"   |
| `decimals`  | `number`                   | `1`                         | Decimal places on the score                        |
| `className` | `string`                   |                             | Placement                                          |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
