# Funnel Chart

A conversion funnel with per-stage widths, curved drop-off bridges, and a loss chip between every stage. An optional summary line reports overall conversion and the single biggest drop-off, all in hand-written SVG.

_Conversion funnel with per-stage drop-off and a loss summary_

- **Category:** Feedback
- **Source:** https://easyui.site/components/funnel-chart
- **Registry:** https://easyui.site/r/funnel-chart.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/FunnelChart.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-10-23
- **Badges:** SVG, Funnel Chart, Data Visualization, Conversion, Interactive

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/funnel-chart
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/funnel-chart.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `funnel-chart.tsx` | `src/components/ui/FunnelChart.tsx` | `components/ui/funnel-chart.tsx` | registry:ui |
| `chart-primitives.tsx` | `src/lib/chart-primitives.tsx` | `lib/chart-primitives.tsx` | registry:lib |
| `dashboard-chart-utils.ts` | `src/lib/dashboard-chart-utils.ts` | `lib/dashboard-chart-utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Proportional stage bars with rounded ends and a color ramp from first to last stage
- Curved bridges show the users lost between each pair of stages
- Drop-off chips sit between stages and highlight the hovered step
- Summary line reports overall conversion and the biggest single drop-off
- Floating tooltip shows users, percentage of the top stage, and the next loss
- Container-aware sizing keeps labels and values readable on mobile
- Keyboard navigation with ArrowUp, ArrowDown, and Escape
- Screen-reader table mirrors every stage value and percentage
- prefers-reduced-motion disables bridge and bar entrance animations

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `stages` | `FunnelStage[]` | `` | Ordered stages with a label, value, and optional color |
| `formatValue` | `(n: number) => string` | `Intl.NumberFormat` | Formats stage values in the chart, tooltip, and data table |
| `showSummary` | `boolean` | `true` | Shows overall conversion and the biggest drop-off above the funnel |
| `animated` | `boolean` | `true` | Enables bridge, bar, and chip entrance animations |
| `ariaLabel` | `string` | `auto-generated` | Accessible chart description and data table caption |
| `className` | `string` | `""` | Additional CSS classes for the funnel wrapper |

## Accessibility

- The SVG exposes role="img" with a descriptive aria-label listing the first and last stages
- ArrowUp and ArrowDown move between stages and Escape dismisses the tooltip
- A visually hidden data table mirrors every stage, value, and percentage of the top stage
- Drop-off chips combine the percentage with the stage labels they sit between
- prefers-reduced-motion disables the bridge, bar, and chip entrance animations

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { FunnelChart } from "@/components/ui/funnel-chart";

const stages = [
  { label: "Visited site", value: 48200 },
  { label: "Signed up", value: 15840 },
  { label: "Created project", value: 9120 },
  { label: "Started paid plan", value: 1380 },
];

export function Demo() {
  return (
    <div className="w-full max-w-lg rounded-2xl bg-white p-5 dark:bg-neutral-950">
      <FunnelChart stages={stages} />
    </div>
  );
}
```
