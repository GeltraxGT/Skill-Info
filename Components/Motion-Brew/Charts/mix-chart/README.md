# MixChart (`mix-chart`)

A white chart card of stacked bars, each bar split into a few vivid segments with small gaps between them. When it scrolls into view the gridlines draw in and the bars grow from the baseline one after another, each segment stacking on the one below, while the total counts up. One bar is chosen and shows its full colours; the rest sit in soft hatched tints of theirs. Hover, tap or arrow to another bar and the colours move there; point at one of its segments and only that segment keeps its full colour while a small white card just above it names that source and its value, one source at a time. Click a source in the legend to switch it off or on: its segments shrink away or grow back, the scale eases to fit and the total recounts. Switch the range and new bars grow in as the total counts to the new figure.

- **Category:** Charts
- **Trigger:** in view, then hover, press and keys. Bars are buttons in a toolbar, so left and right, Home and End move between them and up and down move between a bar's sources; the legend chips are toggle buttons, and reduced motion shows every state at once.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/mix-chart
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `mix-chart.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { MixChart } from "@/components/mix-chart";

const series = [
  { key: "solar", label: "Solar", color: "#ffad1f" },
  { key: "battery", label: "Battery", color: "#16c79a" },
  { key: "grid", label: "Grid", color: "#7b61ff" },
];

const ranges = [
  {
    id: "week",
    label: "Week",
    change: 12.4,
    caption: "used this week",
    points: [
      { label: "Mon", detail: "Monday", values: [14.2, 5.1, 6.8] },
      { label: "Tue", detail: "Tuesday", values: [11.5, 4.2, 9.3] },
    ],
  },
];

export default function Page() {
  return <MixChart title="Home energy" series={series} ranges={ranges} unit="kWh" />;
}
```

## Props

| Prop        | Type                                              | Default                 |                                               |
| ----------- | ------------------------------------------------- | ----------------------- | --------------------------------------------- |
| `title`     | `string`                                          | `"Home energy"`         | Card title                                    |
| `series`    | `{ key; label; color }[]`                         | solar, battery, grid    | The sources, bottom of the stack first        |
| `ranges`    | `{ id; label; points; change?; caption? }[]`      | a week, a month and a year | The range switch; `points` are `{ label; detail?; values }` |
| `unit`      | `string`                                          | `"kWh"`                 | Unit after the numbers                        |
| `decimals`  | `number`                                          | `1`                     | Decimal places on the total and the tooltip   |
| `className` | `string`                                          |                         | Placement                                     |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
