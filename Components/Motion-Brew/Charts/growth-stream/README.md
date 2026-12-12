# GrowthStream (`growth-stream`)

A total built up over time, drawn as nested bands that step wider before each checkpoint. As it comes into view the stream reveals left to right in layers, the outer band leading and the inner ones trailing, while the headline counts up on odometer wheels, and each checkpoint pill pops in exactly as the reveal reaches it. Hover a checkpoint and the headline rolls to the running total there, the caption swaps to how far into the period it is, and the other pills fade away. It shares its type and motion with GoalGauge, SpendingMeter and MetricSplit.

- **Category:** Charts
- **Trigger:** in view, then hover. Checkpoints are focusable buttons that do the same on focus. The change badge pairs its color with an arrow and a number. Reduced motion shows the final state at once.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/growth-stream
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `growth-stream.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { GrowthStream } from "@/components/growth-stream";

export default function Page() {
  return (
    <GrowthStream
      title="Revenue"
      previous={42000}
      checkpoints={[
        { label: "Q1", value: 11800 },
        { label: "Q2", value: 24900 },
        { label: "Q3", value: 36100 },
        { label: "Q4", value: 45300 },
      ]}
      previousLabel="last year"
      periodLabel="the year"
      onAction={() => openReport()}
    />
  );
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `checkpoints` | `StreamCheckpoint[]` | three weeks | `{ label, value }` running totals, left to right; the last is the headline |
| `previous` | `number` | `31350` | Previous period's total, for the change badge and caption |
| `title` | `ReactNode` | `"Income"` | Small label above the number |
| `previousLabel` | `string` | `"last month"` | Previous period's name in the caption |
| `periodLabel` | `string` | `"the month"` | Whole period's name in the hover caption |
| `color` | `string` | `"#8b5cf6"` | Band color; inner bands are lighter steps of it |
| `currency` | `string` | `"USD"` | ISO currency code |
| `locale` | `string` | `"en-US"` | Number formatting locale |
| `duration` | `number` | `1.6` | Reveal and count length, seconds |
| `onAction` | `() => void` | | Round header button pressed; leave out to hide it |
| `actionLabel` | `string` | `"View report"` | Accessible label for the round header button |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
