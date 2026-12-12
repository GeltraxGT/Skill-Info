# Metric HUD

An interactive developer telemetry card featuring hardware-accelerated SVG sparklines, pointer-scrubbing point inspection, spring-animated time range morphing, and delta indicators.

_Interactive telemetry & sparkline HUD with live scrubbing_

- **Category:** Motion
- **Source:** https://easyui.site/components/metric-hud
- **Registry:** https://easyui.site/r/metric-hud.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/MetricHUD.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-19
- **Badges:** SVG Sparklines, Telemetry HUD, Pointer Scrubbing

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/metric-hud
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/metric-hud.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `metric-hud.tsx` | `src/components/ui/MetricHUD.tsx` | `components/ui/metric-hud.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Zero-dependency hardware-accelerated SVG sparkline rendering
- Interactive pointer crosshair scrubbing with dynamic coordinate inspection
- Spring-animated time-range switching (1h, 24h, 7d, 30d)
- Real-time delta trend badges (up / down / neutral) with status aura
- One-click metric value copying with validation feedback

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `metrics` | `MetricItem[]` | `[]` | Array of telemetry metric definitions with time-series data |
| `timeRanges` | `string[]` | `['1h', '24h', '7d', '30d']` | Available time window filters |
| `defaultTimeRange` | `string` | `'24h'` | Initial active time range |
| `className` | `string` | `undefined` | Custom CSS container styling |

## Accessibility

- Semantic region container with ARIA telemetry roles
- Min and max values clearly labeled for assistive technologies
- Keyboard accessible time range selection controls

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { MetricHUD } from "@/components/ui/metric-hud";

const metrics = [
  {
    id: "latency",
    label: "p99 Latency",
    value: "14.2",
    unit: "ms",
    delta: { value: "-18.4%", trend: "down" as const, isPositiveGood: true },
    status: "normal" as const,
    timeSeries: {
      "1h": [18, 17, 16, 15, 14, 14.2],
      "24h": [24, 21, 19, 18, 16, 14.2],
      "7d": [32, 28, 22, 19, 15, 14.2],
    },
  },
  {
    id: "throughput",
    label: "API Throughput",
    value: "84.5k",
    unit: "req/s",
    delta: { value: "+12.1%", trend: "up" as const, isPositiveGood: true },
    status: "normal" as const,
    timeSeries: {
      "1h": [60, 65, 72, 78, 81, 84.5],
      "24h": [40, 52, 68, 74, 80, 84.5],
      "7d": [30, 45, 60, 70, 80, 84.5],
    },
  },
];

export function Demo() {
  return <MetricHUD metrics={metrics} defaultTimeRange="24h" />;
}
```
