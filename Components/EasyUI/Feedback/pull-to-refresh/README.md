# Pull to Refresh

A physical pull-to-refresh component and container featuring realistic elastic resistance curves, smooth cubic bezier line chart visualization with interactive point scrubbing, high/low metrics, and seamless light & dark mode compatibility.

_Elastic pull gesture with smooth interactive line charts and async lifecycle feedback_

- **Category:** Feedback
- **Source:** https://easyui.site/components/pull-to-refresh
- **Registry:** https://easyui.site/r/pull-to-refresh.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/PullToRefresh.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-24
- **Badges:** Gesture Physics, Interactive Chart, Light & Dark, Touch & Pointer

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/pull-to-refresh
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/pull-to-refresh.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `pull-to-refresh.tsx` | `src/components/ui/PullToRefresh.tsx` | `components/ui/pull-to-refresh.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Seamless Light and Dark mode theming with tuned contrast and crisp aesthetics
- Physical logarithmic spring resistance matching iOS and native touch physics
- Interactive pointer and touch chart scrubbing with realtime price and timestamp tracking
- Integrated financial statistics card with smooth bezier curve line chart, area fill, and endpoint glow
- Minimal key metrics summary row (24h High, 24h Low, Volume)
- Reactive time range switching (1H, 4H, 1D) with spring morph pill indicators
- Full async lifecycle support (idle, pulling, ready, refreshing, complete)
- Keyboard accessible refresh triggers (Press R or Enter) and screen reader support

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `onRefresh` | `() => Promise<void> \| void` | `undefined` | Async or sync callback executed when released beyond threshold |
| `threshold` | `number` | `68` | Downward travel distance in pixels required to trigger refresh |
| `maxPull` | `number` | `110` | Maximum drag distance limit |
| `resistance` | `number` | `0.45` | Elastic resistance multiplier |
| `refreshingHoldOffset` | `number` | `48` | Vertical offset to hold content at while refresh resolves |
| `disabled` | `boolean` | `false` | Disables gesture interaction |
| `showDefaultIndicator` | `boolean` | `true` | Show the built-in minimal circular progress indicator |
| `children` | `React.ReactNode` | `<FinancialStatsCard />` | Custom child content to be pulled |

## Accessibility

- Accessible role="region" with aria-busy and aria-label attributes
- Full keyboard support with R key shortcut when focused
- Screen reader accessible hidden refresh button fallback
- Honors prefers-reduced-motion media query

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { PullToRefresh, FinancialStatsCard } from "@/components/ui/pull-to-refresh";

export function Demo() {
  return (
    <PullToRefresh
      onRefresh={async () => {
        await new Promise((res) => setTimeout(res, 1200));
      }}
    >
      <FinancialStatsCard showMetrics showActions />
    </PullToRefresh>
  );
}
```
