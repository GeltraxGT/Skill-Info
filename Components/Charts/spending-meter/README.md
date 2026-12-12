# SpendingMeter (`spending-meter`)

A spending card with a segmented bar. As it comes into view the pills fill one after another while the amount counts up from zero on odometer wheels, with a light motion blur. Each pill is an equal slice of the limit: hover one and the rest dim, and the number rolls to what was spent in that slice with how much of it is used, like the GoalGauge segments. Leave and it rolls back. Reaching the limit swaps the caption to "Limit reached". It shares its look and motion with GoalGauge.

- **Category:** Charts
- **Trigger:** in view, then hover. Arrow keys step through the pills when the meter is focused; Escape returns to the total. Reduced motion shows the final state at once. It is a `role="meter"` with a full text value for screen readers.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/spending-meter
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `spending-meter.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { SpendingMeter } from "@/components/spending-meter";

export default function Page() {
  return <SpendingMeter value={412.5} limit={1500} pills={8} currency="EUR" onAction={() => openReport()} />;
}
```

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `value` | `number` | `1010` | Amount spent; changes count from the old value |
| `limit` | `number` | `1800` | Spending limit |
| `pills` | `number` | `6` | Pills in the bar |
| `color` | `string` | `"#ff8f0f"` | Fill color; the empty pills stay light gray |
| `title` | `ReactNode` | `"Spending limit"` | Card title |
| `subtitle` | `ReactNode` | `"1 to 12 Apr, 2026"` | Line under the title |
| `currency` | `string` | `"USD"` | ISO currency code |
| `locale` | `string` | `"en-US"` | Number formatting locale |
| `duration` | `number` | `1.4` | Fill length, seconds |
| `actionLabel` | `ReactNode` | `"View report"` | Header button; `null` hides it |
| `onAction` | `() => void` | | Header button pressed |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
