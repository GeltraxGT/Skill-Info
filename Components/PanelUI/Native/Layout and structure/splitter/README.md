# Splitter (`splitter`) — PanelUI Native

Panes that share a container, with a seam between them you can drag.

- **Category:** Layout and structure
- **Library:** PanelUI Native (`panelui-native@1.7.1`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/panelui/src/components/splitter/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `react-native`, `react-native-gesture-handler`, `react-native-reanimated`, `tailwind-variants`
- **Internal imports:** `../../hooks/use-direction`, `../../primitives/web-deps`, `../../utils/haptics`, `./splitter-math`
- **Exports:** `DEFAULT_MAX_SIZE`, `DEFAULT_MIN_SIZE`, `Splitter`, `SplitterConstraint`, `SplitterConstraintInput`, `SplitterHandleProps`, `SplitterOrientation`, `SplitterPanelProps`, `SplitterProps`, `isCollapsed`, `layoutOffset`, `normalizeConstraint`, `panelFloor`, `resetLayout`, `resizeLayout`, `resolveLayout`

## Install

From npm (documented as text; not run by the pull script):

```bash
npm install panelui-native
```

Or scaffold a fresh Expo app with the upstream CLI (`npx create-panelui-app`, documented only — never run here), or copy this folder into your project and resolve the shared imports from `../../_shared/` (primitives, utils, hooks, icons, theme).

## Usage

```tsx
import { Splitter } from 'panelui-native';
```

```tsx
<Splitter />
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
