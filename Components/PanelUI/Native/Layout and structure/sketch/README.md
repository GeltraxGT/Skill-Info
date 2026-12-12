# Sketch (`sketch`) — PanelUI Native

Draw with a pen, shapes and an eraser, in a sheet or a whole screen.

- **Category:** Layout and structure
- **Library:** PanelUI Native (`panelui-native@1.7.1`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/panelui/src/components/sketch/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@hugeicons/core-free-icons`, `@hugeicons/react-native`, `react-native`, `react-native-gesture-handler`, `react-native-reanimated`, `react-native-safe-area-context`, `react-native-svg`, `uniwind`
- **Internal imports:** `../../primitives/animated-pressable`, `../../primitives/refs`, `../../utils/cn`, `../../utils/haptics`, `../bottom-sheet`, `../color-picker`
- **Exports:** `Sketch`, `SketchHandle`, `SketchItem`, `SketchProps`, `SketchResult`, `SketchShape`, `SketchSheetProps`, `SketchTool`, `hasSketchRaster`

## Install

From npm (documented as text; not run by the pull script):

```bash
npm install panelui-native
```

Or scaffold a fresh Expo app with the upstream CLI (`npx create-panelui-app`, documented only — never run here), or copy this folder into your project and resolve the shared imports from `../../_shared/` (primitives, utils, hooks, icons, theme).

## Usage

```tsx
import { Sketch } from 'panelui-native';
```

```tsx
<Sketch />
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
