# Treemap Chart (`treemap-chart`) — PanelUI Web

A total, cut into the parts it is made of, sized by area.

- **Category:** Charts
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/treemap-chart/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `@tanstack/charts`, `tailwind-variants`
- **Internal imports:** `./squarify`
- **Exports:** `TreemapChart`, `TreemapChartBreakdown`, `TreemapChartBreakdownProps`, `TreemapChartColor`, `TreemapChartHandle`, `TreemapChartHeader`, `TreemapChartHeaderProps`, `TreemapChartLabels`, `TreemapChartLabelsProps`, `TreemapChartLegend`, `TreemapChartLegendProps`, `TreemapChartProps`, `TreemapChartRole`, `TreemapChartSkeleton`, `TreemapChartSkeletonProps`, `TreemapChartStatus`, `TreemapChartTiles`, `TreemapChartTilesProps`, `TreemapChartTooltip`, `TreemapChartTooltipProps`, `TreemapDatum`, `TreemapRect`, `TreemapTile`, `squarifyLayout`, `useTreemapChart`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/treemap-chart
```

Or from npm as `panelui-web/treemap-chart`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Treemap Chart } from "@/components/panelui/treemap-chart"
```

```tsx
<TreemapChart data={spend}>
  <TreemapChart.Header title="Spend" value="$48,200" />
  <TreemapChart.Tiles />
  <TreemapChart.Labels />
  <TreemapChart.Tooltip />
</TreemapChart>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
