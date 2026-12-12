# Traffic Card

A compact traffic block with a count-up visit total, a Day / Week switcher, and a stacked column chart where every channel is its own rounded capsule. Built with hand-written SVG, light and dark themes, and full keyboard support.

_Traffic total with a Day / Week switcher and stacked capsule columns_

- **Category:** Feedback
- **Source:** https://easyui.site/components/traffic-card
- **Registry:** https://easyui.site/r/traffic-card.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/TrafficCard.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-11-17
- **Badges:** KPI, Stacked Chart, Data Visualization, Interactive, SVG

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/traffic-card
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/traffic-card.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `traffic-card.tsx` | `src/components/ui/TrafficCard.tsx` | `components/ui/traffic-card.tsx` | registry:ui |
| `chart-primitives.tsx` | `src/lib/chart-primitives.tsx` | `lib/chart-primitives.tsx` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Big visit count that counts up on mount and on every range change
- Day / Week segmented control with a spring-sliding active indicator
- Stacked columns render each channel as an independent rounded capsule
- Columns scale to the tallest interval and keep a minimum width on narrow cards
- Pointer and touch scrubbing with a spring-tracked tooltip that glides beside the column
- A ring wraps the whole hovered stack while the other columns recede toward the card colour
- Keyboard support with ArrowLeft, ArrowRight, Home, End, and Escape
- Hand-written SVG with a hidden data table for assistive technology
- Light and dark themes plus prefers-reduced-motion support

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `ranges` | `TrafficRange[]` | `` | Switchable ranges, each with its own points, caption, and optional total |
| `channels` | `TrafficChannel[]` | `` | Channel definitions rendered bottom-to-top in every stacked column |
| `defaultRange` | `string` | `first range` | Range id selected on first render |
| `onRangeChange` | `(id: string) => void` | `` | Called when the visitor switches the Day / Week control |
| `title` | `string` | `"Traffic"` | Heading shown at the top of the card |
| `unit` | `string` | `"visits"` | Noun displayed beside the headline number |
| `format` | `(n: number) => string` | `rounded Intl.NumberFormat` | Formats the headline, tooltip values, and screen-reader table |
| `height` | `number` | `132` | Chart height in pixels |
| `animated` | `boolean` | `true` | Count-up and column entrance animations (disabled for reduced motion) |
| `className` | `string` | `""` | Additional CSS classes for the card |
| `TrafficRange.points` | `TrafficPoint[]` | `` | One column per entry, ordered oldest to newest |
| `TrafficPoint.values` | `Record<string, number>` | `` | Channel id → visits for that interval |
| `TrafficChannel.color` | `string` | `` | Optional CSS color; defaults to the built-in traffic palette |

## Accessibility

- The chart is a focusable image with an aria-label describing the channels and visible interval
- ArrowLeft, ArrowRight, Home, and End move between intervals, and Escape dismisses the tooltip
- The active interval and its total are mirrored in a polite live region
- A visually hidden data table exposes every channel value per interval
- The Day / Week control is a labelled radiogroup with aria-checked state
- prefers-reduced-motion removes the count-up, column, and indicator animations

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { TrafficCard } from "@/components/ui/traffic-card";

const channels = [
  { id: "direct", label: "Direct" },
  { id: "referral", label: "Referral" },
  { id: "social", label: "Social" },
  { id: "search", label: "Search" },
  { id: "paid", label: "Paid" },
];

const ranges = [
  {
    id: "day",
    label: "Day",
    caption: "Last 22 days",
    points: [
      { label: "Oct 27", values: { direct: 210, referral: 340, social: 402, search: 268, paid: 246 } },
      { label: "Oct 28", values: { direct: 246, referral: 372, social: 438, search: 301, paid: 289 } },
      // …one point per column
    ],
  },
  {
    id: "week",
    label: "Week",
    caption: "Last 22 weeks",
    points: [
      { label: "Jun 22", values: { direct: 812, referral: 1290, social: 1520, search: 1040, paid: 960 } },
      // …one point per column
    ],
  },
];

export function Demo() {
  return (
    <div className="w-full max-w-[380px]">
      <TrafficCard channels={channels} ranges={ranges} />
    </div>
  );
}
```
