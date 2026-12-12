# Scatter Chart (`scatter-chart`) — PanelUI Web

Two measured quantities against each other, to show how they relate.

- **Category:** Charts
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/scatter-chart/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `@tanstack/charts`, `tailwind-variants`
- **Internal imports:** `./scatter-scale`
- **Exports:** `ScatterChart`, `ScatterChartColor`, `ScatterChartGrid`, `ScatterChartGridProps`, `ScatterChartHandle`, `ScatterChartHeader`, `ScatterChartHeaderProps`, `ScatterChartLegend`, `ScatterChartLegendProps`, `ScatterChartPoint`, `ScatterChartPoints`, `ScatterChartPointsProps`, `ScatterChartProps`, `ScatterChartSkeleton`, `ScatterChartSkeletonProps`, `ScatterChartStatus`, `ScatterChartTooltip`, `ScatterChartTooltipProps`, `ScatterChartXAxis`, `ScatterChartXAxisProps`, `ScatterChartYAxis`, `ScatterChartYAxisProps`, `useScatterChart`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/scatter-chart
```

Or from npm as `panelui-web/scatter-chart`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Scatter Chart } from "@/components/panelui/scatter-chart"
```

```tsx
<ScatterChart data={sessions} xDataKey="spend">
  <ScatterChart.Grid />
  <ScatterChart.Points dataKey="revenue" />
  <ScatterChart.XAxis />
  <ScatterChart.YAxis />
  <ScatterChart.Tooltip />
</ScatterChart>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
