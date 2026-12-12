# ImageViewer (`image-viewer`) — PanelUI Native

An image that opens out of the page over a blur, to zoom into and swipe through.

- **Category:** Layout and structure
- **Library:** PanelUI Native (`panelui-native@1.7.1`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/panelui/src/components/image-viewer/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `react-native`, `react-native-gesture-handler`, `react-native-reanimated`, `react-native-safe-area-context`, `uniwind`
- **Internal imports:** `../../hooks/use-back-handler`, `../../icons`, `../../primitives/controllable-state`, `../../primitives/portal`, `../../primitives/refs`, `../../primitives/scrim`, `../../primitives/text`, `../../theme/use-theme`, `../../utils/cn`, `../../utils/haptics`, `./image-viewer-geometry`
- **Exports:** `ImageViewer`, `ImageViewerProps`, `ImageViewerTriggerProps`

## Install

From npm (documented as text; not run by the pull script):

```bash
npm install panelui-native
```

Or scaffold a fresh Expo app with the upstream CLI (`npx create-panelui-app`, documented only — never run here), or copy this folder into your project and resolve the shared imports from `../../_shared/` (primitives, utils, hooks, icons, theme).

## Usage

```tsx
import { ImageViewer } from 'panelui-native';
```

```tsx
<ImageViewer />
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
