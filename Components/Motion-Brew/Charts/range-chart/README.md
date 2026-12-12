# RangeChart (`range-chart`)

A white card that charts a range for each day, like heart rate: a pill from each day's low to high on a soft column track, separate bubbles for outlying readings, and a dashed average line. A 7D, 15D or 30D switch picks how many days to show; the bars slim down or widen to fit and grow back in, and the labels change from weekdays to dates. When the card scrolls into view it rises and the pills grow out from the average one after another. Hover a day and its pills widen with white dots at their ends while the other days fade; the big range in the header rolls to that day like an odometer, the caption names it, and the Lowest, Average and Peak tiles roll to match. Move away and it all rolls back. The Full stats button slides its arrow through on hover.

- **Category:** Charts
- **Trigger:** hover (plus press, keys and in view). Each day is a labelled button, so Tab and the Left and Right keys step through them, and the header is announced politely. Reduced motion keeps the states without movement.
- **Engine:** Motion
- **npm packages:** clsx, lucide-react, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/range-chart
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `range-chart.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx lucide-react motion tailwind-merge
```

## Usage

```tsx
import { RangeChart } from "@/components/range-chart";

// Every day you have, oldest first; the chart shows the most recent 7, 15 or 30.
const data = readings.map((r) => ({
  date: new Date(r.day),
  ranges: [[r.min, r.max]],
}));

export default function Health() {
  return (
    <RangeChart title="Heart rate" unit="bpm" data={data} spans={[7, 15, 30]} />
  );
}
```

## Props

| Prop          | Type                                      | Default                    |                                                          |
| ------------- | ----------------------------------------- | -------------------------- | -------------------------------------------------------- |
| `title`       | `string`                                  | `"Heart rate"`             | Card title                                               |
| `unit`        | `string`                                  | `"bpm"`                    | Unit after the numbers                                   |
| `data`        | `{ date: Date; ranges: [low, high][] }[]` | 30 days                    | Every day, oldest first; a short range reads as a bubble |
| `spans`       | `number[]`                                | `[7, 15, 30]`              | Spans the switch offers, in days                         |
| `defaultSpan` | `number`                                  | `7`                        | Span shown first                                         |
| `average`     | `number`                                  | mean of the shown readings | Value of the dashed average line                         |
| `color`       | `string`                                  | a warm red                 | Range colour                                             |
| `onFullStats` | `() => void`                              |                            | Called by the Full stats button                          |
| `className`   | `string`                                  |                            | Placement                                                |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
