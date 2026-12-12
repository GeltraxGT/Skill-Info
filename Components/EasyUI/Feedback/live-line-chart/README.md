# Live Line Chart

A real-time line chart that scrolls right-to-left, with a large current-value readout, a live delta, and a pause control. Hover or touch the chart to freeze the stream and scrub it with a crosshair tooltip.

_Scrolling real-time line chart with pause, scrub, and live readout_

- **Category:** Feedback
- **Source:** https://easyui.site/components/live-line-chart
- **Registry:** https://easyui.site/r/live-line-chart.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/LiveLineChart.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-10-23
- **Badges:** SVG, Live Data, Line Chart, Data Visualization, Interactive

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/live-line-chart
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/live-line-chart.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `live-line-chart.tsx` | `src/components/ui/LiveLineChart.tsx` | `components/ui/live-line-chart.tsx` | registry:ui |
| `chart-primitives.tsx` | `src/lib/chart-primitives.tsx` | `lib/chart-primitives.tsx` | registry:lib |
| `dashboard-chart-utils.ts` | `src/lib/dashboard-chart-utils.ts` | `lib/dashboard-chart-utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Subscribes to any push-based source such as a WebSocket, SSE stream, or interval
- Draws directly into the DOM at 60fps without React re-renders on every frame
- Auto-scaling y-range that eases smoothly as the visible window changes
- Hovering or touching pauses the stream and freezes the frame for inspection
- Crosshair tooltip shows the sampled value and how many seconds ago it arrived
- Large readout with a live delta and a pause/resume button
- Optional fixed y-domain, custom units, formatters, and colors
- Pauses rendering when off-screen or when the tab is hidden
- Container-aware sizing and prefers-reduced-motion support

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `source` | `(push) => void \| (() => void)` | `` | Data feed subscription; call push(value) for each new reading and return a cleanup |
| `initial` | `number[]` | `` | Known values, oldest to newest, spaced intervalMs apart and ending now |
| `intervalMs` | `number` | `1000` | Approximate arrival interval and the smoothing delay |
| `windowSeconds` | `number` | `60` | Seconds visible in the scrolling window |
| `height` | `number` | `220` | Chart height in pixels |
| `color` | `string` | `CHART_COLORS[0]` | Line stroke and area gradient color |
| `unit` | `string` | `""` | Unit shown beside the readout and tooltip values |
| `formatValue` | `(n: number) => string` | `Intl.NumberFormat` | Formats the current value, tooltip, and aria text |
| `domain` | `[number, number]` | `` | Fixed y-range instead of auto-scaling to the visible window |
| `showReadout` | `boolean` | `true` | Shows the large current value, delta, and pause button |
| `ariaLabel` | `string` | `auto-generated` | Accessible description for the chart image role |
| `className` | `string` | `""` | Additional CSS classes for the chart wrapper |

## Accessibility

- The SVG exposes role="img" with an aria-label that includes the window and current value
- The pause button uses aria-pressed and a descriptive resume or pause label
- Live updates pause on hover, touch, or pointer dismissal so touch users can inspect the frame
- Paused state is announced through an aria-live status region
- prefers-reduced-motion disables the head pulse and easing motion

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { LiveLineChart } from "@/components/ui/live-line-chart";

export function Demo() {
  return (
    <div className="w-full max-w-2xl rounded-2xl bg-white p-5 dark:bg-neutral-950">
      <LiveLineChart
        initial={[1240, 1280, 1235, 1310, 1290]}
        unit="req/s"
        height={220}
        source={(push) => {
          const id = setInterval(() => push(1200 + Math.random() * 300), 1000);
          return () => clearInterval(id);
        }}
      />
    </div>
  );
}
```
