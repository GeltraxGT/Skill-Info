# Line Chart (`line-chart`) — PanelUI Web

A series over time, drawn in from the left.

- **Category:** Charts
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/line-chart/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `@tanstack/charts`, `d3-shape`, `tailwind-variants`
- **Internal imports:** `./line-scale`
- **Exports:** `LineChart`, `LineChartArea`, `LineChartAreaProps`, `LineChartColor`, `LineChartCurve`, `LineChartDatum`, `LineChartGrid`, `LineChartGridProps`, `LineChartHandle`, `LineChartHeader`, `LineChartHeaderProps`, `LineChartLegend`, `LineChartLegendProps`, `LineChartLine`, `LineChartLineProps`, `LineChartMarker`, `LineChartMarkerProps`, `LineChartProps`, `LineChartReferenceLine`, `LineChartReferenceLineProps`, `LineChartSkeleton`, `LineChartSkeletonProps`, `LineChartStatus`, `LineChartTooltip`, `LineChartTooltipProps`, `LineChartXAxis`, `LineChartXAxisProps`, `LineChartYAxis`, `LineChartYAxisProps`, `useLineChart`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/line-chart
```

Or from npm as `panelui-web/line-chart`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Line Chart } from "@/components/panelui/line-chart"
```

```tsx
<LineChart data={visits} xDataKey="date">
  <LineChart.Grid />
  <LineChart.Area dataKey="visits" />
  <LineChart.Line dataKey="visits" />
  <LineChart.XAxis />
  <LineChart.Tooltip />
</LineChart>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
