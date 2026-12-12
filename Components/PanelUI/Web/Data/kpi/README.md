# KPI (`kpi`) — PanelUI Web

One number and what it is doing: its change, its shape over time, its progress to a target.

- **Category:** Data
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/kpi/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `Kpi`, `KpiActions`, `KpiActionsProps`, `KpiChart`, `KpiChartProps`, `KpiColor`, `KpiContent`, `KpiContentProps`, `KpiFooter`, `KpiFooterProps`, `KpiGoodDirection`, `KpiGroup`, `KpiGroupProps`, `KpiHeader`, `KpiHeaderProps`, `KpiIcon`, `KpiIconProps`, `KpiProgress`, `KpiProgressProps`, `KpiProps`, `KpiSeparator`, `KpiSeparatorProps`, `KpiStat`, `KpiStatProps`, `KpiTitle`, `KpiTitleProps`, `KpiTone`, `KpiTrend`, `KpiTrendProps`, `KpiValue`, `KpiValueProps`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/kpi
```

Or from npm as `panelui-web/kpi`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { KPI } from "@/components/panelui/kpi"
```

```tsx
<Kpi>
  <Kpi.Title>Subscribers</Kpi.Title>
  <Kpi.Value>18,240</Kpi.Value>
  <Kpi.Trend value={6.4} caption="this month" />
</Kpi>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
