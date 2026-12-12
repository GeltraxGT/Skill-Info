# Stat Card

A KPI tile with a count-up headline number, a direction-aware delta pill, and a scrubable sparkline. Pair several with StatGrid for a responsive metrics row that works from phones to wide dashboards.

_KPI tile with count-up, delta pill, and scrubable sparkline_

- **Category:** Feedback
- **Source:** https://easyui.site/components/stat-card
- **Registry:** https://easyui.site/r/stat-card.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/StatCard.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-10-23
- **Badges:** KPI, Sparkline, Data Visualization, Interactive, SVG

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/stat-card
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/stat-card.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `stat-card.tsx` | `src/components/ui/StatCard.tsx` | `components/ui/stat-card.tsx` | registry:ui |
| `chart-primitives.tsx` | `src/lib/chart-primitives.tsx` | `lib/chart-primitives.tsx` | registry:lib |
| `dashboard-chart-utils.ts` | `src/lib/dashboard-chart-utils.ts` | `lib/dashboard-chart-utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Count-up headline number on mount that follows the sparkline while scrubbing
- Delta pill computes change from a previous value or accepts an explicit percentage
- Direction-aware coloring with goodWhen="down" for churn, latency, and costs
- Hand-written SVG sparkline with a smooth monotone curve and gradient fill
- Pointer and touch scrubbing with a spring cursor and per-point labels
- Keyboard support with ArrowLeft, ArrowRight, and Escape
- StatGrid auto-fits tiles from a single mobile column to full-width rows
- Light and dark themes plus prefers-reduced-motion support

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` | `` | Metric name shown above the headline number |
| `value` | `number` | `` | Headline number; usually the latest point of trend |
| `trend` | `number[]` | `` | Sparkline points ordered oldest to newest |
| `trendLabels` | `string[]` | `` | Names for each trend point, shown while scrubbing |
| `previous` | `number` | `` | Previous-period value used to compute the delta pill |
| `delta` | `number` | `` | Explicit delta percentage, overriding the computed value |
| `goodWhen` | `"up" \| "down"` | `"up"` | Which direction counts as positive news |
| `period` | `string` | `"vs previous period"` | Caption under the number when not scrubbing |
| `format` | `(n: number) => string` | `Intl.NumberFormat` | Formats the headline, labels, and aria text |
| `color` | `string` | `CHART_COLORS[0]` | Sparkline stroke and gradient color |
| `animated` | `boolean` | `true` | Counts up on mount and animates the line (disabled for reduced motion) |
| `className` | `string` | `""` | Additional CSS classes for the card |
| `StatGrid.children` | `ReactNode` | `` | StatCard tiles to arrange responsively |
| `StatGrid.className` | `string` | `""` | Additional CSS classes for the grid |

## Accessibility

- The card is a focusable group with an aria-label announcing the value and delta direction
- ArrowLeft and ArrowRight scrub the sparkline and Escape clears the active point
- The active point is mirrored in an aria-live status region
- Decorative SVG pieces are aria-hidden while the sparkline exposes a trend description
- prefers-reduced-motion disables the count-up, line draw, and pulse animations

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { StatCard, StatGrid } from "@/components/ui/stat-card";

const revenue = [41200, 42100, 41800, 43600, 44200, 45800, 47100];

export function Demo() {
  return (
    <StatGrid>
      <StatCard
        label="Revenue"
        value={revenue[revenue.length - 1]}
        previous={revenue[0]}
        trend={revenue}
        period="Last 7 days"
      />
      <StatCard
        label="Churn"
        value={2.4}
        previous={2.9}
        trend={[2.9, 2.8, 2.7, 2.6, 2.5, 2.4]}
        goodWhen="down"
        format={(n) => `${n.toFixed(1)}%`}
        period="Last 6 weeks"
        color="#ff6b8b"
      />
    </StatGrid>
  );
}
```
