# MetricSplit (`metric-split`)

A card that splits a total across three metrics: one rounded bar of proportional segments (solid, light, striped), with each metric's dot, label and odometer number under its segment. On view the segments slide in one after another while the numbers count up from zero. Switching Week, Month or Year on the compact pill switch rolls the numbers to the new values as the columns glide to their new widths. Hover a column and the others dim while its label swaps to its share of the total. It shares its look and motion with GoalGauge and SpendingMeter.

- **Category:** Charts
- **Trigger:** in view, then hover and press. Columns are focusable and show their share on focus; the period switch is a keyboard-friendly radio group. Reduced motion shows final states at once.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/metric-split
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `metric-split.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { MetricSplit } from "@/components/metric-split";

export default function Page() {
  return (
    <MetricSplit
      title="Store traffic"
      metrics={["Visitors", "Add to cart", "Orders"]}
      periods={[
        { label: "Today", values: [820, 140, 36] },
        { label: "Week", values: [5120, 902, 214] },
      ]}
      onAction={() => openReport()}
    />
  );
}
```

It shows exactly three metrics; the third uses a striped bar so it never relies on shade alone. Columns never shrink below 92px, so labels stay readable; the card is 420px wide by default.

## Props

| Prop | Type | Default | |
|---|---|---|---|
| `metrics` | `string[]` | visits, page views, downloads | Three metric names, left to right |
| `periods` | `MetricSplitPeriod[]` | week, month, year | `{ label, values }` per option on the switch |
| `defaultPeriod` | `string` | first period | Period shown first |
| `color` | `string` | `"#8b5cf6"` | Base color for the three segments and dots |
| `title` | `ReactNode` | `"Site activity"` | Card title |
| `subtitle` | `ReactNode` | `"How people find and use your page"` | Line under the title |
| `duration` | `number` | `1.4` | Count-up and width glide, seconds |
| `locale` | `string` | `"en-US"` | Number formatting locale |
| `actionLabel` | `ReactNode` | `"View report"` | Accessible label for the round header button |
| `onAction` | `() => void` | | Header button pressed; leave out to hide it |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
