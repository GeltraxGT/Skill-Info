# Bar Chart (`bar-chart`) — PanelUI Web

Categories compared by length, grouped or stacked.

- **Category:** Charts
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/bar-chart/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `@tanstack/charts`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `BarChart`, `BarChartBar`, `BarChartBarProps`, `BarChartColor`, `BarChartDatum`, `BarChartGrid`, `BarChartGridProps`, `BarChartHandle`, `BarChartHeader`, `BarChartHeaderProps`, `BarChartLegend`, `BarChartLegendProps`, `BarChartOrientation`, `BarChartProps`, `BarChartSkeleton`, `BarChartSkeletonProps`, `BarChartStatus`, `BarChartTexture`, `BarChartTooltip`, `BarChartTooltipProps`, `BarChartXAxis`, `BarChartXAxisProps`, `BarChartYAxis`, `BarChartYAxisProps`, `useBarChart`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/bar-chart
```

Or from npm as `panelui-web/bar-chart`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Bar Chart } from "@/components/panelui/bar-chart"
```

```tsx
<BarChart data={revenue} xDataKey="month">
  <BarChart.Grid />
  <BarChart.Bar dataKey="revenue" />
  <BarChart.XAxis />
  <BarChart.Tooltip />
</BarChart>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
