# Bar Picker (`bar-picker`) — PanelUI Web

A short run of values as columns of lights, one column picked.

- **Category:** Data
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/bar-picker/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `BarPicker`, `BarPickerBar`, `BarPickerColor`, `BarPickerProps`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/bar-picker
```

Or from npm as `panelui-web/bar-picker`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Bar Picker } from "@/components/panelui/bar-picker"
```

```tsx
const week: BarPickerBar[] = [
  { label: 'Mon', name: 'Monday', value: 9 },
  { label: 'Tue', name: 'Tuesday', value: 14 },
  { label: 'Wed', name: 'Wednesday', value: 11 },
]

<BarPicker data={week} value={day} onValueChange={setDay} />
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
