# Candlestick Chart

A production-ready financial candlestick chart powered by TradingView lightweight-charts, with an OHLCV crosshair, volume bars, wheel zoom, drag panning, range presets, theme-aware styling, and loading, empty, and error states.

_Professional OHLCV candlestick chart with crosshair, volume, and zoom_

- **Category:** Feedback
- **Source:** https://easyui.site/components/candlestick-chart
- **Registry:** https://easyui.site/r/candlestick-chart.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/CandlestickChart.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-12-07
- **Badges:** Financial, Candlestick, TradingView, Interactive, Data Visualization

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/candlestick-chart
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/candlestick-chart.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `candlestick-chart.tsx` | `src/components/ui/CandlestickChart.tsx` | `components/ui/candlestick-chart.tsx` | registry:ui |

## Dependencies

- npm: `lightweight-charts`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Accurate OHLC candlestick rendering with theme-aware bullish and bearish colors
- Crosshair that follows the pointer and updates a floating OHLCV tooltip plus an inline legend
- Volume histogram rendered under the candles on an isolated overlay price scale
- Mouse-wheel zoom, drag panning, pinch zoom on touch devices, and double-click reset
- Range presets (1M, 3M, 6M, 1Y, All) with an active state and a reset-zoom control
- Dynamic right price axis and bottom time axis with locale-aware formatting
- Responsive ResizeObserver sizing for desktop, tablet, and mobile layouts
- Loading skeleton, empty-data state, and retryable error state
- Automatic dark/light theme detection with explicit light, dark, and auto modes
- Canvas rendering keeps large OHLCV datasets smooth while React only re-renders the tooltip chrome
- Keyboard navigation through visible bars with a screen-reader OHLCV table
- Deterministic, realistic sample OHLCV data exported for quick prototypes

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `data` | `readonly CandlestickBar[]` | `SAMPLE_CANDLESTICK_DATA` | OHLCV bars. Accepts daily YYYY-MM-DD strings or UNIX seconds; sorts, de-duplicates, and validates rows. |
| `symbol` | `string` | `"NVDA"` | Ticker displayed in the header and accessible labels |
| `name` | `string` | `"NVIDIA Corporation"` | Instrument name shown under the ticker |
| `exchange` | `string` | `"NASDAQ"` | Exchange badge shown next to the symbol; pass an empty string to hide it |
| `currency` | `string` | `"USD"` | ISO currency code used by the default price formatter |
| `locale` | `string` | `"en-US"` | BCP 47 locale for prices, dates, volume, and the chart axis |
| `pricePrecision` | `number` | `2` | Decimal places used by the default price formatter and axis (clamped to 0–8) |
| `height` | `number` | `340` | Plot height in pixels, excluding the header and footer |
| `theme` | `"light" \| "dark" \| "auto"` | `"auto"` | Explicit theme or automatic detection from the nearest .dark ancestor |
| `bullishColor` | `string` | `theme-aware green` | Custom color for bullish candle bodies and wicks |
| `bearishColor` | `string` | `theme-aware red` | Custom color for bearish candle bodies and wicks |
| `showGrid` | `boolean` | `true` | Shows or hides the subtle horizontal and vertical grid |
| `showVolume` | `boolean` | `true` | Shows or hides the volume histogram and adjusts the candle scale margin |
| `showPreviousClose` | `boolean` | `true` | Draws a dashed line at the previous close |
| `timeframes` | `readonly CandlestickTimeframe[]` | `DEFAULT_CANDLESTICK_TIMEFRAMES` | Range shortcuts with a label and a recent-bar count; pass [] to hide them |
| `defaultTimeframe` | `string` | `"3M"` | Label of the range selected on first render |
| `timeVisible` | `boolean` | `false` | Shows intraday times on the time axis and in the tooltip |
| `loading` | `boolean` | `false` | Renders a candle skeleton over the plot and sets aria-busy |
| `error` | `string \| null` | `null` | Error message shown in place of the plot |
| `onRetry` | `() => void` | `undefined` | Retry action rendered inside the error state |
| `onCrosshairMove` | `(bar: CandlestickBar \| null) => void` | `undefined` | Notifies consumers when the hovered or keyboard-selected bar changes |
| `formatPrice` | `(price: number) => string` | `Intl currency formatter` | Overrides price formatting in the header, axis, legend, and tooltip |
| `formatVolume` | `(volume: number) => string` | `compact Intl formatter` | Overrides volume formatting in the legend and tooltip |
| `ariaLabel` | `string` | `auto-generated` | Accessible label for the overall chart section |
| `className` | `string` | `""` | Additional classes for the chart shell, such as a max width |

## Accessibility

- The chart region is focusable and exposes a descriptive label with the symbol and bar count
- Arrow keys move through the visible bars, Home and End jump to the visible edges, and Escape dismisses the readout
- A polite live region announces the date and OHLCV values selected from the keyboard
- A visually hidden table mirrors the most recent 24 sessions with date, open, high, low, close, and volume
- Loading uses role="status" and aria-busy; errors use role="alert" with an optional retry button
- Every toolbar control has a visible focus ring, an accessible label, and aria-pressed for the active range
- Theming does not rely on color alone — values are labelled and the candle direction is described in text

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import {
  CandlestickChart,
  SAMPLE_CANDLESTICK_DATA,
} from "@/components/ui/candlestick-chart";

export function MarketPanel() {
  return (
    <CandlestickChart
      data={SAMPLE_CANDLESTICK_DATA}
      symbol="NVDA"
      name="NVIDIA Corporation"
      exchange="NASDAQ"
      defaultTimeframe="3M"
      height={340}
    />
  );
}

// Custom colors, no grid, forced dark theme
<CandlestickChart
  data={bars}
  symbol="BTC-USD"
  currency="USD"
  theme="dark"
  bullishColor="#22c55e"
  bearishColor="#ef4444"
  showGrid={false}
  showVolume
/>

// Loading, empty, and error states
<CandlestickChart loading />
<CandlestickChart data={[]} symbol="ACME" />
<CandlestickChart error="Market data is temporarily unavailable." onRetry={refetch} />
```
