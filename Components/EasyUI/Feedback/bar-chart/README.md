# Bar Chart

A hand-written, dependency-free SVG bar chart with grouped and stacked layouts, morphing bar transitions, interactive legend toggles, and accessible hover and keyboard tooltips.

_Animated grouped and stacked SVG bar chart with legend filtering_

- **Category:** Feedback
- **Source:** https://easyui.site/components/bar-chart
- **Registry:** https://easyui.site/r/bar-chart.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/BarChart.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-10-23
- **Badges:** SVG, Bar Chart, Data Visualization, Interactive

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/bar-chart
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/bar-chart.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `bar-chart.tsx` | `src/components/ui/BarChart.tsx` | `components/ui/bar-chart.tsx` | registry:ui |
| `chart-primitives.tsx` | `src/lib/chart-primitives.tsx` | `lib/chart-primitives.tsx` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Grouped and stacked layouts with interruptible, morphing bar transitions
- Zero charting library dependencies — every bar is generated with hand-written SVG paths
- Interactive legend that toggles series on and off while keeping at least one visible
- Floating tooltip tracks the hovered category and shows per-series values and totals
- Container-aware sizing with a ResizeObserver so the chart fits cards on mobile
- Screen-reader table and keyboard navigation with arrow keys, Home, End, and Escape
- Honors prefers-reduced-motion by disabling entrance and layout animations

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `data` | `BarDatum[]` | `` | Categories to render; each row needs a label plus one numeric key per series |
| `series` | `BarSeries[]` | `` | Series definitions with a data key, display label, and optional color |
| `variant` | `"grouped" \| "stacked"` | `"grouped"` | Places bars side by side or stacks them on top of each other |
| `height` | `number` | `260` | Height of the chart area in pixels |
| `formatValue` | `(n: number) => string` | `Intl.NumberFormat` | Formats values shown in tooltips and the accessible data table |
| `formatTick` | `(n: number) => string` | `compact Intl.NumberFormat` | Formats the y-axis tick labels |
| `showLegend` | `boolean` | `true` | Shows the interactive series legend when more than one series exists |
| `animated` | `boolean` | `true` | Enables entrance and bar morph animations (disabled for reduced motion) |
| `ariaLabel` | `string` | `auto-generated` | Accessible description for the chart image role |
| `className` | `string` | `""` | Additional CSS classes for the chart wrapper |

## Accessibility

- The SVG exposes role="img" with a descriptive aria-label derived from the series and category count
- ArrowLeft and ArrowRight move the active category, Home and End jump to the first or last, and Escape dismisses the tooltip
- A visually hidden data table mirrors every category and series value for screen readers
- Legend buttons use aria-pressed to communicate the visible state of each series
- Tooltips are aria-hidden because the same information is available through the data table and focus interactions
- prefers-reduced-motion disables entrance, morph, and hover-band transitions

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { BarChart } from "@/components/ui/bar-chart";

const data = [
  { label: "Jan", web: 2400, mobile: 1700 },
  { label: "Feb", web: 2800, mobile: 1950 },
  { label: "Mar", web: 3150, mobile: 2120 },
];

const series = [
  { key: "web", label: "Web" },
  { key: "mobile", label: "Mobile" },
];

export function Demo() {
  return (
    <div className="w-full max-w-2xl rounded-2xl bg-white p-5 dark:bg-neutral-950">
      <BarChart data={data} series={series} variant="grouped" height={260} />
    </div>
  );
}
```
