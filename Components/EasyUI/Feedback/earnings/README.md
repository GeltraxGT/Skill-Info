# Earnings

An earnings summary card that counts up the total, plots a scrubable trend line, and breaks income down by source with a hoverable split bar and a 7D / 30D / 12M period switcher. Light and dark themes, fully responsive.

_Earnings summary card with count-up total, scrubable trend, and source breakdown_

- **Category:** Feedback
- **Source:** https://easyui.site/components/earnings
- **Registry:** https://easyui.site/r/earnings.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/Earnings.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-11-02
- **Badges:** Data Visualization, Earnings, SVG, Split Bar, Interactive

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/earnings
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/earnings.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `earnings.tsx` | `src/components/ui/Earnings.tsx` | `components/ui/earnings.tsx` | registry:ui |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Count-up headline total with a direction-aware delta pill against the previous period
- Hand-drawn monotone cubic trend line that resamples and morphs smoothly between periods
- Pointer, touch, and keyboard scrubbing with a spring-tracked crosshair and per-point labels
- Single split bar plus a row per income source, each with a share bar and optional change badge
- Hover, tap, or focus a source to promote it to the headline readout and dim the rest
- Segmented 7D / 30D / 12M switcher with layout-animated selection and an onPeriodChange callback
- Optional next-payout footer with a formatted amount
- Intl currency and locale formatting, light and dark themes, and prefers-reduced-motion support

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `periods` | `EarningsPeriod[]` | `` | Period datasets, each with its trend, optional previous total, and income sources |
| `defaultPeriod` | `string` | `second period when 3+ exist` | ID of the period shown first |
| `onPeriodChange` | `(id: string) => void` | `undefined` | Called when the active period changes |
| `title` | `string` | `'Earnings'` | Card heading and default readout label |
| `currency` | `string` | `'USD'` | ISO currency code passed to Intl.NumberFormat |
| `locale` | `string` | `'en-US'` | Locale used for currency formatting |
| `payout` | `{ label?: string; date: string; amount?: number }` | `undefined` | Optional footer line for the next payout |
| `animated` | `boolean` | `true` | Counts numbers up and animates the chart on mount; reduced motion always wins |
| `className` | `string` | `''` | Additional CSS classes for the card root |
| `EarningsPeriod.id` | `string` | `` | Unique period identifier used by the switcher |
| `EarningsPeriod.label` | `string` | `` | Segmented-control label such as "30D" |
| `EarningsPeriod.comparison` | `string` | `` | Caption under the delta, e.g. "vs previous 30 days" |
| `EarningsPeriod.total` | `number` | `` | Headline total; defaults to the sum of the sources |
| `EarningsPeriod.previous` | `number` | `` | Previous-period total used to compute the delta |
| `EarningsPeriod.trend` | `number[]` | `` | Earnings per point, ordered oldest to newest |
| `EarningsPeriod.trendLabels` | `string[]` | `` | Names for each trend point, shown while scrubbing |
| `EarningsPeriod.sources` | `EarningsSource[]` | `` | Income sources with amount, optional change, color, and icon |
| `EarningsSource.id` | `string` | `` | Unique source identifier |
| `EarningsSource.label` | `string` | `` | Source name used in the list and readout |
| `EarningsSource.amount` | `number` | `` | Amount earned from this source in the period |
| `EarningsSource.change` | `number` | `` | Percent change versus the previous period |
| `EarningsSource.color` | `string` | `` | Any CSS color; defaults to a palette entry |
| `EarningsSource.icon` | `ReactNode` | `` | Optional icon; defaults to a colored initial |

## Accessibility

- The card is a labelled section with an aria-live readout for totals, sources, and scrubbed points
- The trend SVG is focusable and supports ArrowLeft, ArrowRight, and Escape for keyboard scrubbing
- Source rows are native buttons with aria-pressed and visible focus rings
- A visually hidden table mirrors every source amount and share for screen readers
- prefers-reduced-motion disables count-ups, line draw, and spring transitions

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { Earnings, type EarningsPeriod } from "@/components/ui/earnings";

const periods: EarningsPeriod[] = [
  {
    id: "30d",
    label: "30D",
    comparison: "vs previous 30 days",
    previous: 9800,
    trend: [240, 310, 280, 390, 420, 380, 510],
    trendLabels: ["Oct 1", "Oct 6", "Oct 11", "Oct 16", "Oct 21", "Oct 26", "Oct 31"],
    sources: [
      { id: "sponsors", label: "Sponsors", amount: 4200, change: 8.2 },
      { id: "pro", label: "Pro licenses", amount: 3100, change: 14.6 },
      { id: "affiliate", label: "Affiliate", amount: 1250, change: -3.1 },
    ],
  },
];

export function Demo() {
  return (
    <div className="w-full max-w-[520px]">
      <Earnings
        periods={periods}
        payout={{ date: "Nov 5", amount: 1240 }}
        onPeriodChange={(id) => console.log(id)}
      />
    </div>
  );
}
```
