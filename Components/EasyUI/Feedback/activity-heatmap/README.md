# Activity Heatmap

A GitHub-style contribution calendar and weekday-by-hour activity grid with automatic column fitting, quarterly color levels, hover tooltips, and keyboard navigation.

_Responsive contribution calendar and weekday-by-hour activity grid_

- **Category:** Feedback
- **Source:** https://easyui.site/components/activity-heatmap
- **Registry:** https://easyui.site/r/activity-heatmap.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/ActivityHeatmap.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-10-23
- **Badges:** SVG, Heatmap, Data Visualization, Calendar, Interactive

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/activity-heatmap
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/activity-heatmap.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `activity-heatmap.tsx` | `src/components/ui/ActivityHeatmap.tsx` | `components/ui/activity-heatmap.tsx` | registry:ui |
| `chart-primitives.tsx` | `src/lib/chart-primitives.tsx` | `lib/chart-primitives.tsx` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Calendar mode renders one cell per day in a GitHub-style contribution grid
- Hours mode renders a 7 × 24 weekday-by-hour matrix with crosshair bands
- Automatically drops columns on narrow screens so cells never fall below the minimum size
- Quartile-based color levels adapt to the actual data distribution
- Month and weekday labels collapse intelligently as the container narrows
- Summary line reports total activity and the peak day or cell
- Tooltip follows the active cell with a spring-tracked position and live region updates
- Honors prefers-reduced-motion by removing the staggered cell entrance animation

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `mode` | `"calendar" \| "hours"` | `"calendar"` | One cell per day or a weekday-by-hour grid |
| `data` | `HeatDay[]` | `` | Calendar data as { date: "YYYY-MM-DD" \| Date, value: number } entries |
| `matrix` | `number[][]` | `` | Hours-mode matrix with 7 rows (weekdays) and 24 columns (hours) |
| `rowLabels` | `string[]` | `["Mon", … , "Sun"]` | Row names used in hours mode |
| `weeks` | `number` | `53` | Maximum number of weeks to show in calendar mode |
| `endDate` | `string \| Date` | `` | Last day displayed; defaults to the latest date in the data |
| `weekStart` | `0 \| 1` | `0` | First day of the week: 0 for Sunday, 1 for Monday |
| `color` | `string` | `"#34d399"` | Base color mixed into the activity levels |
| `unit` | `string` | `"contributions"` | Plural noun used in the summary and tooltip |
| `minCell` | `number` | `11` | Smallest cell size before calendar columns are dropped |
| `animated` | `boolean` | `true` | Enables the staggered cell entrance animation |
| `ariaLabel` | `string` | `auto-generated` | Accessible description for the heatmap image role |
| `className` | `string` | `""` | Additional CSS classes for the heatmap wrapper |

## Accessibility

- The SVG exposes role="img" with an aria-label that includes the total activity summary
- Arrow keys move the active cell, and Escape dismisses the tooltip
- A polite live region announces the active cell date and value for screen readers
- Every cell carries a descriptive date title used by the floating tooltip
- Reduced-motion users skip the staggered cell entrance animation

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { ActivityHeatmap } from "@/components/ui/activity-heatmap";

const data = [
  { date: "2026-10-18", value: 3 },
  { date: "2026-10-19", value: 9 },
  { date: "2026-10-20", value: 5 },
  { date: "2026-10-21", value: 12 },
];

export function Demo() {
  return (
    <div className="w-full max-w-3xl rounded-2xl bg-white p-5 dark:bg-neutral-950">
      <ActivityHeatmap data={data} weekStart={1} unit="contributions" />
    </div>
  );
}
```
