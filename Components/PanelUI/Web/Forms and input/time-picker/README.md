# Time Picker (`time-picker`) — PanelUI Web

Hours and minutes on two drums that turn on a ball, with the parts of the day round it.

- **Category:** Forms and input
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/time-picker/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** `./clock`
- **Exports:** `TimePicker`, `TimePickerContent`, `TimePickerContentProps`, `TimePickerFan`, `TimePickerFanProps`, `TimePickerField`, `TimePickerFieldProps`, `TimePickerProps`, `TimePickerSphere`, `TimePickerSphereProps`, `TimePickerTrigger`, `TimePickerTriggerProps`, `TimePickerWheel`, `TimePickerWheelProps`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/time-picker
```

Or from npm as `panelui-web/time-picker`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Time Picker } from "@/components/panelui/time-picker"
```

```tsx
<TimePicker value={time} onValueChange={setTime}>
  <TimePicker.Field>
    <TimePicker.Trigger />
  </TimePicker.Field>
  <TimePicker.Content>
    <TimePicker.Sphere />
  </TimePicker.Content>
</TimePicker>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
