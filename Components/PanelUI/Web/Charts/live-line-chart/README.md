# Live Line Chart (`live-line-chart`) — PanelUI Web

A reading that keeps arriving, against a window that keeps moving.

- **Category:** Charts
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/live-line-chart/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `@tanstack/charts`, `d3-shape`, `tailwind-variants`
- **Internal imports:** `./live-line-accessibility`, `./live-line-lifecycle`
- **Exports:** `LiveLineChart`, `LiveLineChartArea`, `LiveLineChartAreaProps`, `LiveLineChartColor`, `LiveLineChartCurve`, `LiveLineChartGrid`, `LiveLineChartGridProps`, `LiveLineChartHandle`, `LiveLineChartHeader`, `LiveLineChartHeaderProps`, `LiveLineChartLine`, `LiveLineChartLineProps`, `LiveLineChartProps`, `LiveLineChartSkeleton`, `LiveLineChartSkeletonProps`, `LiveLineChartStatus`, `LiveLineChartTip`, `LiveLineChartTipProps`, `LiveLineChartTooltip`, `LiveLineChartTooltipProps`, `LiveLineChartXAxis`, `LiveLineChartXAxisProps`, `LiveLineChartYAxis`, `LiveLineChartYAxisProps`, `LiveLineMomentum`, `LiveLineMomentumColors`, `LiveLinePoint`, `useLiveLineChart`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/live-line-chart
```

Or from npm as `panelui-web/live-line-chart`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Live Line Chart } from "@/components/panelui/live-line-chart"
```

```tsx
<LiveLineChart data={points} window={30}>
  <LiveLineChart.Header title="Requests / sec" />
  <LiveLineChart.Grid />
  <LiveLineChart.Area />
  <LiveLineChart.Line />
  <LiveLineChart.Tip />
  <LiveLineChart.XAxis />
  <LiveLineChart.Tooltip />
</LiveLineChart>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
