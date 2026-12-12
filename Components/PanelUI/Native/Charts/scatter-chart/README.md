# ScatterChart (`scatter-chart`) — PanelUI Native

Two quantities against each other, to show how they relate.

- **Category:** Charts
- **Library:** PanelUI Native (`panelui-native@1.7.1`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/panelui/src/components/scatter-chart/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `react-native`, `react-native-gesture-handler`, `react-native-reanimated`, `react-native-svg`, `uniwind`
- **Internal imports:** `../../hooks/use-skeleton-handoff`, `../../primitives/chart-accessibility`, `../../primitives/text`, `../../utils/chart`, `../../utils/cn`
- **Exports:** `ScatterChart`, `ScatterChartDatum`, `ScatterChartGridProps`, `ScatterChartHandle`, `ScatterChartHeaderProps`, `ScatterChartLegendProps`, `ScatterChartPoint`, `ScatterChartPointsProps`, `ScatterChartProps`, `ScatterChartSkeletonProps`, `ScatterChartStatus`, `ScatterChartTooltipProps`, `ScatterChartXAxisProps`, `ScatterChartYAxisProps`, `useScatterChart`

## Install

From npm (documented as text; not run by the pull script):

```bash
npm install panelui-native
```

Or scaffold a fresh Expo app with the upstream CLI (`npx create-panelui-app`, documented only — never run here), or copy this folder into your project and resolve the shared imports from `../../_shared/` (primitives, utils, hooks, icons, theme).

## Usage

```tsx
import { ScatterChart } from 'panelui-native';
```

```tsx
<ScatterChart data={sessions} xDataKey="spend">
  <ScatterChart.Grid />
  <ScatterChart.Points dataKey="revenue" />
  <ScatterChart.XAxis />
  <ScatterChart.YAxis />
  <ScatterChart.Tooltip />
</ScatterChart>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
