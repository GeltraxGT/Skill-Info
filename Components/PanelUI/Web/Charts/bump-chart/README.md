# Bump Chart (`bump-chart`) — PanelUI Web

How a set of things ranked against each other over time.

- **Category:** Charts
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/bump-chart/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `@tanstack/charts`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `BumpChart`, `BumpChartColor`, `BumpChartDatum`, `BumpChartGrid`, `BumpChartGridProps`, `BumpChartHandle`, `BumpChartHeader`, `BumpChartHeaderProps`, `BumpChartLabels`, `BumpChartLabelsProps`, `BumpChartLegend`, `BumpChartLegendProps`, `BumpChartLine`, `BumpChartLineProps`, `BumpChartProps`, `BumpChartSkeleton`, `BumpChartSkeletonProps`, `BumpChartStandings`, `BumpChartStandingsProps`, `BumpChartStatus`, `BumpChartTooltip`, `BumpChartTooltipProps`, `BumpChartXAxis`, `BumpChartXAxisProps`, `BumpChartYAxis`, `BumpChartYAxisProps`, `BumpRanks`, `bumpRanks`, `useBumpChart`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/bump-chart
```

Or from npm as `panelui-web/bump-chart`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Bump Chart } from "@/components/panelui/bump-chart"
```

```tsx
<BumpChart data={league} xDataKey="week" defaultHighlight="harbour">
  <BumpChart.Grid />
  <BumpChart.Line dataKey="harbour" label="Harbour" color="chart-2" />
  <BumpChart.Line dataKey="northside" label="Northside" />
  <BumpChart.YAxis />
  <BumpChart.XAxis />
  <BumpChart.Labels />
  <BumpChart.Tooltip />
</BumpChart>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
