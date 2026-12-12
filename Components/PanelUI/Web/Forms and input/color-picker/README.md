# Color Picker (`color-picker`) — PanelUI Web

A colour disc as a ball, with the value, the swatches, the shades and the colour's name on circles round it.

- **Category:** Forms and input
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/color-picker/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** `./color`
- **Exports:** `ColorPicker`, `ColorPickerContent`, `ColorPickerContentProps`, `ColorPickerFan`, `ColorPickerFanProps`, `ColorPickerField`, `ColorPickerFieldProps`, `ColorPickerMore`, `ColorPickerPanel`, `ColorPickerPanelProps`, `ColorPickerProps`, `ColorPickerSphere`, `ColorPickerSphereProps`, `ColorPickerSwatches`, `ColorPickerSwatchesProps`, `ColorPickerTrigger`, `ColorPickerTriggerProps`, `formatColor`, `nameOf`, `parseColor`, `toHex`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/color-picker
```

Or from npm as `panelui-web/color-picker`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Color Picker } from "@/components/panelui/color-picker"
```

```tsx
<ColorPicker value={color} onValueChange={setColor}>
  <ColorPicker.Field>
    <ColorPicker.Trigger />
  </ColorPicker.Field>
  <ColorPicker.Content>
    <ColorPicker.Sphere />
  </ColorPicker.Content>
</ColorPicker>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
