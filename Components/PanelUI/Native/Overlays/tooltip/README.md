# Tooltip (`tooltip`) — PanelUI Native

A small label that names the control under your finger.

- **Category:** Overlays
- **Library:** PanelUI Native (`panelui-native@1.7.1`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/panelui/src/components/tooltip/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `react-native`, `react-native-reanimated`, `react-native-safe-area-context`, `tailwind-variants`
- **Internal imports:** `../../primitives/portal`, `../../primitives/refs`, `../../primitives/text`, `../../utils/cn`
- **Exports:** `Tooltip`, `TooltipAlign`, `TooltipArrowProps`, `TooltipContentProps`, `TooltipDescriptionProps`, `TooltipOpenOn`, `TooltipPlacement`, `TooltipProps`, `TooltipTitleProps`, `TooltipTriggerProps`, `TooltipVariant`

## Install

From npm (documented as text; not run by the pull script):

```bash
npm install panelui-native
```

Or scaffold a fresh Expo app with the upstream CLI (`npx create-panelui-app`, documented only — never run here), or copy this folder into your project and resolve the shared imports from `../../_shared/` (primitives, utils, hooks, icons, theme).

## Usage

```tsx
import { Tooltip } from 'panelui-native';
```

```tsx
<Tooltip />
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
