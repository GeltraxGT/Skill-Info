# Mirror Area Chart (`mirror-area-chart`) — PanelUI Web

Two readings of one timeline, one above a baseline and one below it.

- **Category:** Charts
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/mirror-area-chart/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `@tanstack/charts`, `d3-shape`, `tailwind-variants`
- **Internal imports:** `./mirror-scale`
- **Exports:** `MirrorAreaChart`, `MirrorAreaChartArea`, `MirrorAreaChartAreaProps`, `MirrorAreaChartBaseline`, `MirrorAreaChartBaselineProps`, `MirrorAreaChartColor`, `MirrorAreaChartCurve`, `MirrorAreaChartDatum`, `MirrorAreaChartGrid`, `MirrorAreaChartGridProps`, `MirrorAreaChartHandle`, `MirrorAreaChartHeader`, `MirrorAreaChartHeaderProps`, `MirrorAreaChartLegend`, `MirrorAreaChartLegendProps`, `MirrorAreaChartProps`, `MirrorAreaChartSkeleton`, `MirrorAreaChartSkeletonProps`, `MirrorAreaChartStatus`, `MirrorAreaChartTooltip`, `MirrorAreaChartTooltipProps`, `MirrorAreaChartXAxis`, `MirrorAreaChartXAxisProps`, `MirrorAreaChartYAxis`, `MirrorAreaChartYAxisProps`, `useMirrorAreaChart`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/mirror-area-chart
```

Or from npm as `panelui-web/mirror-area-chart`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Mirror Area Chart } from "@/components/panelui/mirror-area-chart"
```

```tsx
<MirrorAreaChart data={load} xDataKey="time">
  <MirrorAreaChart.Grid />
  <MirrorAreaChart.Area dataKey="jobs" label="Jobs" />
  <MirrorAreaChart.Area dataKey="share" label="% high" side="bottom" color="chart-3" />
  <MirrorAreaChart.Baseline />
  <MirrorAreaChart.XAxis />
  <MirrorAreaChart.Tooltip />
</MirrorAreaChart>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
