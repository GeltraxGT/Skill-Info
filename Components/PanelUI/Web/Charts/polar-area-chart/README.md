# Polar Area Chart (`polar-area-chart`) — PanelUI Web

Several readings compared on one measure, as a dial.

- **Category:** Charts
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/polar-area-chart/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `@tanstack/charts`, `tailwind-variants`
- **Internal imports:** `./polar-layout`
- **Exports:** `PolarAreaChart`, `PolarAreaChartColor`, `PolarAreaChartGrid`, `PolarAreaChartGridProps`, `PolarAreaChartHandle`, `PolarAreaChartHeader`, `PolarAreaChartHeaderProps`, `PolarAreaChartLabels`, `PolarAreaChartLabelsProps`, `PolarAreaChartLegend`, `PolarAreaChartLegendProps`, `PolarAreaChartProps`, `PolarAreaChartSkeleton`, `PolarAreaChartSkeletonProps`, `PolarAreaChartStatus`, `PolarAreaChartTooltip`, `PolarAreaChartTooltipProps`, `PolarAreaChartWedges`, `PolarAreaChartWedgesProps`, `PolarAreaDatum`, `usePolarAreaChart`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/polar-area-chart
```

Or from npm as `panelui-web/polar-area-chart`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Polar Area Chart } from "@/components/panelui/polar-area-chart"
```

```tsx
<PolarAreaChart data={scores} size={240}>
  <PolarAreaChart.Grid />
  <PolarAreaChart.Wedges />
  <PolarAreaChart.Labels />
  <PolarAreaChart.Tooltip />
  <PolarAreaChart.Legend />
</PolarAreaChart>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
