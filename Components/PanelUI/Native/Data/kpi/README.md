# Kpi (`kpi`) — PanelUI Native

One number, what it is doing, and the shape it made getting there.

- **Category:** Data
- **Library:** PanelUI Native (`panelui-native@1.7.1`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/panelui/src/components/kpi/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `react-native`, `tailwind-variants`, `uniwind`
- **Internal imports:** `../../icons`, `../../primitives/refs`, `../../primitives/text`, `../../utils/chart`, `../../utils/cn`, `../line-chart`, `../progress`, `../surface`
- **Exports:** `Kpi`, `KpiActionsProps`, `KpiContentProps`, `KpiFooterProps`, `KpiGoodDirection`, `KpiGroupOrientation`, `KpiGroupProps`, `KpiHeaderProps`, `KpiIconProps`, `KpiProgressProps`, `KpiProps`, `KpiSeparatorProps`, `KpiSparklineProps`, `KpiStatProps`, `KpiTitleProps`, `KpiTone`, `KpiTrendProps`, `KpiValueProps`

## Install

From npm (documented as text; not run by the pull script):

```bash
npm install panelui-native
```

Or scaffold a fresh Expo app with the upstream CLI (`npx create-panelui-app`, documented only — never run here), or copy this folder into your project and resolve the shared imports from `../../_shared/` (primitives, utils, hooks, icons, theme).

## Usage

```tsx
import { Kpi } from 'panelui-native';
```

```tsx
<Kpi />
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
