# Donut Chart

A hand-written SVG donut and half-ring gauge with animated arcs, a live center readout, hover highlighting, and a legend that filters slices without collapsing the ring.

_Animated SVG donut and gauge chart with a live center value_

- **Category:** Feedback
- **Source:** https://easyui.site/components/donut-chart
- **Registry:** https://easyui.site/r/donut-chart.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/DonutChart.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-10-23
- **Badges:** SVG, Donut Chart, Gauge, Data Visualization, Interactive

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/donut-chart
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/donut-chart.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `donut-chart.tsx` | `src/components/ui/DonutChart.tsx` | `components/ui/donut-chart.tsx` | registry:ui |
| `chart-primitives.tsx` | `src/lib/chart-primitives.tsx` | `lib/chart-primitives.tsx` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Full donut and semi-circle gauge variants from the same component
- Spring-animated arcs that grow in on mount and stretch on hover or focus
- Animated center number that counts up to the total and switches to the hovered slice
- Interactive legend toggles slices while keeping at least one visible
- Automatically holds the legend beside the ring on wide containers and below it on mobile
- Zero charting library dependencies with a fully responsive SVG
- Honors prefers-reduced-motion for arcs, center number, and readout transitions

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `data` | `DonutDatum[]` | `` | Slices with a label, numeric value, and optional color |
| `variant` | `"donut" \| "semi"` | `"donut"` | Renders a full ring or a half-ring gauge |
| `size` | `number` | `240` | Largest diameter in pixels; the chart shrinks to fit narrow containers |
| `thickness` | `number` | `16` | Stroke width of the ring in pixels |
| `centerLabel` | `string` | `"Total"` | Caption shown above the total in the center |
| `formatValue` | `(n: number) => string` | `Intl.NumberFormat` | Formats center values, slice values, and tooltips |
| `showLegend` | `boolean` | `true` | Shows the interactive slice legend |
| `animated` | `boolean` | `true` | Enables intro and value animations (disabled for reduced motion) |
| `ariaLabel` | `string` | `auto-generated` | Accessible description for the chart image role |
| `className` | `string` | `""` | Additional CSS classes for the chart wrapper |

## Accessibility

- The SVG exposes role="img" with a descriptive aria-label that includes the chart type and total
- Legend buttons use aria-pressed to communicate whether a slice is visible
- Slices respond to pointer hover and keyboard focus on their legend rows
- The center readout announces the active slice label, value, and percentage visually
- prefers-reduced-motion disables arc growth, number counting, and readout transitions

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { DonutChart } from "@/components/ui/donut-chart";

const data = [
  { label: "Compute", value: 5240 },
  { label: "Storage", value: 3180 },
  { label: "Bandwidth", value: 2260 },
  { label: "Databases", value: 1610 },
];

export function Demo() {
  return (
    <div className="w-full max-w-md rounded-2xl bg-white p-5 dark:bg-neutral-950">
      <DonutChart
        data={data}
        centerLabel="Total spend"
        formatValue={(value) => `$${value.toLocaleString()}`}
      />
    </div>
  );
}
```
