# Interactive Area Chart

A hand-written, dependency-free interactive SVG area chart with interruptible dataset morphing, Catmull-Rom spline resampling, scrubbing tooltip, and keyboard accessibility.

_Zero-dependency interactive SVG area chart with range morphing and scrubbing_

- **Category:** Feedback
- **Source:** https://easyui.site/components/interactive-area-chart
- **Registry:** https://easyui.site/r/interactive-area-chart.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/InteractiveAreaChart.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-10-13
- **Badges:** SVG, Area Chart, Data Visualization, Interactive

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/interactive-area-chart
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/interactive-area-chart.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `interactive-area-chart.tsx` | `src/components/ui/InteractiveAreaChart.tsx` | `components/ui/interactive-area-chart.tsx` | registry:ui |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Hand-crafted SVG path generation with zero charting library dependencies
- Interruptible dataset morphing transition between date ranges (7D, 30D, 1Y)
- Catmull-Rom spline interpolation for smooth curve rendering
- Fluid scrubbing with spring-tracked crosshair, dot, and floating tooltip
- Full keyboard scrubbing support using Left and Right arrow keys

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `data` | `AreaChartData` | `DEFAULT_AREA_CHART_DATA` | Dictionary of time-series datasets keyed by range labels (e.g. 7D, 30D, 1Y) |
| `defaultRange` | `string` | `"30D"` | Initial active range key |
| `title` | `string` | `"Revenue"` | Chart title displayed in header |
| `height` | `number` | `280` | Fixed pixel height of the chart SVG area |
| `className` | `string` | `""` | Additional CSS class names |

## Accessibility

- Accessible role="img" with descriptive dynamic aria-label summarizing range and values
- Keyboard navigatable with ArrowLeft and ArrowRight to scrub through data points
- Escape key dismisses active hover tooltip and scrubber
- ARIA role="tablist" and role="tab" with aria-selected for range selection buttons
- Honors prefers-reduced-motion by bypassing initial line draw animation and spring delays

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { InteractiveAreaChart } from "@/components/ui/interactive-area-chart";

export function Demo() {
  return (
    <div className="w-full max-w-2xl p-6 bg-white dark:bg-neutral-950 rounded-2xl border border-neutral-200 dark:border-neutral-800">
      <InteractiveAreaChart title="Monthly Recurring Revenue" />
    </div>
  );
}
```
