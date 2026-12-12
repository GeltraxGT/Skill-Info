# GoalGauge (`goal-gauge`)

A half-ring goal meter split by source. As the card comes into view the colored segments sweep up in order and the total counts up from zero on odometer wheels. Hover a segment and the center number rolls to that part, with its color, name and share in place of the goal line, while the rest dims. Hover the gray remainder to see what is left to go.

- **Category:** Charts
- **Trigger:** in view, then hover. Arrow keys step through the parts when the meter is focused; Escape returns to the total. The hovered part is always named next to its color, so identity never rides on color alone. Reduced motion shows the final state at once.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/goal-gauge
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `goal-gauge.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { GoalGauge } from "@/components/goal-gauge";

export default function Page() {
  return (
    <GoalGauge
      title="Holiday fund"
      goal={1500}
      currency="EUR"
      locale="de-DE"
      segments={[
        { label: "Salary", value: 600 },
        { label: "Bonus", value: 250 },
        { label: "Gifts", value: 90 },
      ]}
      onAction={() => openReport()}
    />
  );
}
```

Pass `value` instead of `segments` for a single-color meter.

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `segments` | `GaugeSegment[]` | five sources | `{ label, value, color? }`; the total is their sum. Up to five colors, the rest fold into "Other" |
| `value` | `number` | | Single amount, used when `segments` is not set |
| `color` | `string` | `"#269a5a"` | Color for the single-amount arc |
| `goal` | `number` | `1200` | Target amount |
| `title` | `ReactNode` | `"Saving goal"` | Card title |
| `subtitle` | `ReactNode` | `"1 to 12 Apr, 2026"` | Line under the title |
| `currency` | `string` | `"USD"` | ISO currency code |
| `locale` | `string` | `"en-US"` | Number formatting locale |
| `duration` | `number` | `1.4` | Sweep length, seconds |
| `actionLabel` | `ReactNode` | `"View report"` | Header button; `null` hides it |
| `onAction` | `() => void` | | Header button pressed |

The built-in colors are a categorical palette that passes contrast and color-blind separation checks on light and dark cards.

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
