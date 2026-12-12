# WeekHoursGrid (`week-hours-grid`) — PanelUI Native

A week of hours, one row per day, with the taken parts filled in.

- **Category:** Data
- **Library:** PanelUI Native (`panelui-native@1.7.1`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/panelui/src/components/week-hours-grid/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `react-native`, `tailwind-variants`
- **Internal imports:** `../../primitives/refs`, `../../primitives/text`, `../../utils/cn`
- **Exports:** `WeekHoursBlock`, `WeekHoursGrid`, `WeekHoursGridProps`, `WeekHoursLegendItem`, `WeekHoursRow`, `WeekHoursTone`

## Install

From npm (documented as text; not run by the pull script):

```bash
npm install panelui-native
```

Or scaffold a fresh Expo app with the upstream CLI (`npx create-panelui-app`, documented only — never run here), or copy this folder into your project and resolve the shared imports from `../../_shared/` (primitives, utils, hooks, icons, theme).

## Usage

```tsx
import { WeekHoursGrid } from 'panelui-native';
```

```tsx
<WeekHoursGrid
  from={6}
  to={22}
  ticks={[6, 10, 14, 18, 22]}
  rows={[
    { key: 'mon', label: 'Mon', blocks: [{ start: 9, end: 12 }, { start: 16, end: 20 }] },
    { key: 'sun', label: 'Sun', off: true, blocks: [] },
  ]}
/>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
