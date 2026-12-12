# Heatmap Chart (`heatmap-chart`) — PanelUI Web

A calendar of bins, shaded by how much happened in each.

- **Category:** Charts
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/heatmap-chart/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `@tanstack/charts`, `tailwind-variants`
- **Internal imports:** `./heatmap-calendar`
- **Exports:** `HeatmapBin`, `HeatmapCell`, `HeatmapChart`, `HeatmapChartCells`, `HeatmapChartCellsProps`, `HeatmapChartHeader`, `HeatmapChartHeaderProps`, `HeatmapChartLegend`, `HeatmapChartLegendProps`, `HeatmapChartProps`, `HeatmapChartSeparator`, `HeatmapChartSeparatorProps`, `HeatmapChartTooltip`, `HeatmapChartTooltipProps`, `HeatmapChartXAxis`, `HeatmapChartXAxisProps`, `HeatmapChartYAxis`, `HeatmapChartYAxisProps`, `HeatmapColumn`, `HeatmapLayout`, `buildHeatmapCalendar`, `useHeatmapChart`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/heatmap-chart
```

Or from npm as `panelui-web/heatmap-chart`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Heatmap Chart } from "@/components/panelui/heatmap-chart"
```

```tsx
<HeatmapChart data={weeks}>
  <HeatmapChart.XAxis />
  <HeatmapChart.YAxis />
  <HeatmapChart.Cells />
  <HeatmapChart.Tooltip />
  <HeatmapChart.Legend />
</HeatmapChart>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
