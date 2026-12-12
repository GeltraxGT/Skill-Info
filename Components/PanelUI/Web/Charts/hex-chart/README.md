# Hex Chart (`hex-chart`) — PanelUI Web

A whole broken into parts, counted out in hexagonal cells.

- **Category:** Charts
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/hex-chart/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `@tanstack/charts`, `tailwind-variants`
- **Internal imports:** `./hex-layout`
- **Exports:** `HexChart`, `HexChartCells`, `HexChartCellsProps`, `HexChartHandle`, `HexChartHeader`, `HexChartHeaderProps`, `HexChartLegend`, `HexChartLegendProps`, `HexChartProps`, `HexChartSkeleton`, `HexChartSkeletonProps`, `HexChartStatus`, `HexChartTooltip`, `HexChartTooltipProps`, `HexDatum`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/hex-chart
```

Or from npm as `panelui-web/hex-chart`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Hex Chart } from "@/components/panelui/hex-chart"
```

```tsx
<HexChart data={attribution}>
  <HexChart.Cells />
  <HexChart.Tooltip />
  <HexChart.Legend />
</HexChart>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
