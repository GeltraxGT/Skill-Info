# Date Picker (`date-picker`) — PanelUI Web

A month on a drum that turns on a ball, with the search, the months and the years on circles round it.

- **Category:** Forms and input
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/date-picker/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** `./calendar`
- **Exports:** `DatePicker`, `DatePickerContent`, `DatePickerContentProps`, `DatePickerFan`, `DatePickerFanProps`, `DatePickerField`, `DatePickerFieldProps`, `DatePickerPanel`, `DatePickerPanelProps`, `DatePickerProps`, `DatePickerSphere`, `DatePickerSphereProps`, `DatePickerStrip`, `DatePickerStripProps`, `DatePickerTrigger`, `DatePickerTriggerProps`, `DateRange`, `DateValue`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/date-picker
```

Or from npm as `panelui-web/date-picker`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Date Picker } from "@/components/panelui/date-picker"
```

```tsx
<DatePicker value={date} onValueChange={setDate}>
  <DatePicker.Field placeholder="Pick a date">
    <DatePicker.Trigger />
  </DatePicker.Field>
  <DatePicker.Content>
    <DatePicker.Sphere />
  </DatePicker.Content>
</DatePicker>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
