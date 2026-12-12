# Pie Chart (`pie-chart`) — PanelUI Web

One total, divided between its parts.

- **Category:** Charts
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/pie-chart/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `@tanstack/charts`, `tailwind-variants`
- **Internal imports:** `./pie-layout`
- **Exports:** `PieChart`, `PieChartCenter`, `PieChartCenterProps`, `PieChartColor`, `PieChartHandle`, `PieChartHeader`, `PieChartHeaderProps`, `PieChartLegend`, `PieChartLegendProps`, `PieChartProps`, `PieChartSkeleton`, `PieChartSkeletonProps`, `PieChartSlices`, `PieChartSlicesProps`, `PieChartStatus`, `PieDatum`, `usePieChart`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/pie-chart
```

Or from npm as `panelui-web/pie-chart`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Pie Chart } from "@/components/panelui/pie-chart"
```

```tsx
<PieChart data={spend} size={208} innerRadius={0.62}>
  <PieChart.Header title="August" />
  <PieChart.Slices />
  <PieChart.Center />
  <PieChart.Legend />
</PieChart>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
