# ActivityGrid (`activity-grid`)

A white card with a year of daily activity as a heatmap: one column per week, one square per day, in tints and shades of one colour, dark ink by default: light on quiet days, deep on the busiest. When it scrolls into view the squares sweep in as a diagonal wave from the oldest week to today while the total counts up beside a change chip. Hover a day and its row and column stay lit while the rest dims, with a tooltip naming the day and its count; hover a step of the legend and only the days at that level stay lit. Three tiles below count up the total, the longest streak and the current streak. The grid measures its own width and shows as many recent weeks as fit, so it sits in a small card and stretches to the full year on a wide one, with the numbers counting to their new values as it resizes.

- **Category:** Charts
- **Trigger:** in view, then hover, keys and resize. The grid is focusable and the arrow keys read each day aloud; reduced motion shows the final state at once.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/activity-grid
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `activity-grid.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { ActivityGrid } from "@/components/activity-grid";

// One value per day, oldest first; the last one is today.
const sessions: number[] = await getDailySessions();

export default function Page() {
  return <ActivityGrid title="Focus sessions" unit="session" data={sessions} className="max-w-3xl" />;
}
```

## Props

| Prop        | Type       | Default             |                                                                 |
| ----------- | ---------- | ------------------- | --------------------------------------------------------------- |
| `title`     | `string`   | `"Focus sessions"`  | Card title                                                      |
| `data`      | `number[]` | a sample year       | One value per day, oldest first, the last one is today          |
| `endDate`   | `Date`     | today               | The last day in `data`                                          |
| `unit`      | `string`   | `"session"`         | What is counted, singular                                       |
| `palette`   | `"ink" \| "green" \| "violet" \| "mint" \| "amber" \| "sky"` | `"ink"` | One colour in four tints and shades; ink turns light in dark mode |
| `colors`    | `[string, string, string, string]` | | Your own four level colours, quietest to busiest; overrides `palette` |
| `cellSize`  | `number`   | `11`                | Preferred square size in px; grows to 16 when the year fits     |
| `showStats` | `boolean`  | `true`              | Show the total and streak tiles                                 |
| `className` | `string`   |                     | Placement and width; the grid fits whatever width it is given   |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
