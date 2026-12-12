# Day Grid (`day-grid`) — PanelUI Web

A run of days as a field of dots, each sized by how much happened on it.

- **Category:** Data
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/day-grid/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `DayCell`, `DayGrid`, `DayGridCaption`, `DayGridCaptionProps`, `DayGridColor`, `DayGridDescription`, `DayGridDescriptionProps`, `DayGridLegend`, `DayGridLegendProps`, `DayGridProps`, `DayGridSummaryCounts`, `DayGridTitle`, `DayGridTitleProps`, `DayGridWeekdays`, `DayGridWeekdaysProps`, `DayLevel`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/day-grid
```

Or from npm as `panelui-web/day-grid`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Day Grid } from "@/components/panelui/day-grid"
```

```tsx
const days: DayCell[] = [
  { level: 0, label: '1 Sep, nothing written' },
  { level: 2, label: '2 Sep, 880 words' },
  { level: 4, label: '3 Sep, 2,210 words' },
]

<DayGrid cells={days} columns={7} />
<DayGrid.Legend />
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
