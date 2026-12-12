# ColorPicker (`color-picker`) — PanelUI Native

A colour chosen by dragging — a saturation square or a wheel, a hue scale, and opacity.

- **Category:** Forms and input
- **Library:** PanelUI Native (`panelui-native@1.7.1`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/panelui/src/components/color-picker/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@react-native-masked-view/masked-view`, `expo-linear-gradient`, `react-native`, `react-native-gesture-handler`, `react-native-reanimated`, `react-native-svg`, `tailwind-variants`, `uniwind`
- **Internal imports:** `../../hooks/use-direction`, `../../primitives/refs`, `../../primitives/text`, `../../primitives/web-deps`, `../../utils/cn`, `../../utils/color`, `../../utils/haptics`, `../popover`, `./color-picker-accessibility`
- **Exports:** `ColorPicker`, `ColorPickerAlphaProps`, `ColorPickerAreaProps`, `ColorPickerBrightnessProps`, `ColorPickerChannel`, `ColorPickerChannelProps`, `ColorPickerContentProps`, `ColorPickerFieldProps`, `ColorPickerHueProps`, `ColorPickerPresentation`, `ColorPickerPreviewProps`, `ColorPickerProps`, `ColorPickerSize`, `ColorPickerSwatchesProps`, `ColorPickerTriggerProps`, `ColorPickerWheelProps`

## Install

From npm (documented as text; not run by the pull script):

```bash
npm install panelui-native
```

Or scaffold a fresh Expo app with the upstream CLI (`npx create-panelui-app`, documented only — never run here), or copy this folder into your project and resolve the shared imports from `../../_shared/` (primitives, utils, hooks, icons, theme).

## Usage

```tsx
import { ColorPicker } from 'panelui-native';
```

```tsx
<ColorPicker />
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
