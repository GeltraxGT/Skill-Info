# Waterfall Chart (`waterfall-chart`) — PanelUI Web

How a run of changes carried one total to another, with each step floating on the running balance.

- **Category:** Charts
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/waterfall-chart/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `@tanstack/charts`, `tailwind-variants`
- **Internal imports:** `./waterfall-steps`
- **Exports:** `WaterfallChart`, `WaterfallChartBars`, `WaterfallChartBarsProps`, `WaterfallChartColor`, `WaterfallChartConnectors`, `WaterfallChartConnectorsProps`, `WaterfallChartGrid`, `WaterfallChartGridProps`, `WaterfallChartHandle`, `WaterfallChartHeader`, `WaterfallChartHeaderProps`, `WaterfallChartLegend`, `WaterfallChartLegendProps`, `WaterfallChartOrientation`, `WaterfallChartProps`, `WaterfallChartSkeleton`, `WaterfallChartSkeletonProps`, `WaterfallChartStatus`, `WaterfallChartTooltip`, `WaterfallChartTooltipProps`, `WaterfallChartValues`, `WaterfallChartValuesProps`, `WaterfallChartXAxis`, `WaterfallChartXAxisProps`, `WaterfallChartYAxis`, `WaterfallChartYAxisProps`, `WaterfallDatum`, `WaterfallStep`, `useWaterfallChart`, `waterfallSteps`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/waterfall-chart
```

Or from npm as `panelui-web/waterfall-chart`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Waterfall Chart } from "@/components/panelui/waterfall-chart"
```

```tsx
<WaterfallChart data={bridge}>
  <WaterfallChart.Grid />
  <WaterfallChart.Connectors />
  <WaterfallChart.Bars />
  <WaterfallChart.XAxis />
  <WaterfallChart.Tooltip />
</WaterfallChart>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
