# Plot (`plot`) — PanelUI Web

A chart you assemble from marks on one shared scale, for the shapes the named charts do not cover.

- **Category:** Charts
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/plot/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `@tanstack/charts`, `tailwind-variants`
- **Internal imports:** `./plot-scale`
- **Exports:** `Plot`, `PlotArea`, `PlotAreaProps`, `PlotBars`, `PlotBarsProps`, `PlotBound`, `PlotBox`, `PlotColor`, `PlotCursor`, `PlotCursorProps`, `PlotCurve`, `PlotDatum`, `PlotDots`, `PlotDotsProps`, `PlotGeometry`, `PlotGrid`, `PlotGridProps`, `PlotHandle`, `PlotHeader`, `PlotHeaderProps`, `PlotLayer`, `PlotLayerProps`, `PlotLegend`, `PlotLegendProps`, `PlotLine`, `PlotLineProps`, `PlotOverlay`, `PlotOverlayProps`, `PlotPoint`, `PlotProps`, `PlotRule`, `PlotRuleProps`, `PlotScale`, `PlotSeriesProps`, `PlotStatus`, `PlotTooltip`, `PlotTooltipProps`, `PlotXAxis`, `PlotXAxisProps`, `PlotYAxis`, `PlotYAxisProps`, `areaPath`, `bandOf`, `barPath`, `compactNumber`, `linePath`, `segment`, `usePlot`, `usePlotCursor`, `xAt`, `xOf`, `yOf`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/plot
```

Or from npm as `panelui-web/plot`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Plot } from "@/components/panelui/plot"
```

```tsx
<Plot data={months} xDataKey="month">
  <Plot.Grid />
  <Plot.Bars dataKey="revenue" color="info" />
  <Plot.Line dataKey="costs" color="primary" />
  <Plot.YAxis />
  <Plot.XAxis />
</Plot>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
