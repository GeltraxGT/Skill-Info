# Bubble Chart (`bubble-chart`) — PanelUI Web

One labelled circle per row, on two measured axes, with a third quantity on each circle's area.

- **Category:** Charts
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/bubble-chart/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `@tanstack/charts`, `tailwind-variants`
- **Internal imports:** `./bubble-scale`
- **Exports:** `BubbleChart`, `BubbleChartBubbles`, `BubbleChartBubblesProps`, `BubbleChartGrid`, `BubbleChartGridProps`, `BubbleChartHandle`, `BubbleChartHeader`, `BubbleChartHeaderProps`, `BubbleChartLabels`, `BubbleChartLabelsProps`, `BubbleChartLegend`, `BubbleChartLegendProps`, `BubbleChartPoint`, `BubbleChartProps`, `BubbleChartQuadrants`, `BubbleChartQuadrantsProps`, `BubbleChartSizeKey`, `BubbleChartSizeKeyProps`, `BubbleChartSkeleton`, `BubbleChartSkeletonProps`, `BubbleChartStatus`, `BubbleChartTooltip`, `BubbleChartTooltipProps`, `BubbleChartTrend`, `BubbleChartTrendProps`, `BubbleChartXAxis`, `BubbleChartXAxisProps`, `BubbleChartYAxis`, `BubbleChartYAxisProps`, `useBubbleChart`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/bubble-chart
```

Or from npm as `panelui-web/bubble-chart`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Bubble Chart } from "@/components/panelui/bubble-chart"
```

```tsx
<BubbleChart data={products} xDataKey="growth" yDataKey="margin" sizeKey="revenue" labelKey="code">
  <BubbleChart.Grid />
  <BubbleChart.Bubbles />
  <BubbleChart.Labels />
  <BubbleChart.XAxis />
  <BubbleChart.YAxis />
  <BubbleChart.Tooltip />
</BubbleChart>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
