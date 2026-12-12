# ScrollHeader (`scroll-header`) — PanelUI Native

A screen title that hands over to a compact bar as the page scrolls.

- **Category:** Layout and structure
- **Library:** PanelUI Native (`panelui-native@1.7.1`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/panelui/src/components/scroll-header/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `expo-linear-gradient`, `react-native`, `react-native-reanimated`, `react-native-safe-area-context`, `tailwind-variants`, `uniwind`
- **Internal imports:** `../../primitives/refs`, `../../primitives/scrim`, `../../primitives/text`, `../../primitives/web-deps`, `../../theme/use-theme`, `../../utils/cn`, `./scroll-header-math`
- **Exports:** `ScrollHeader`, `ScrollHeaderActionsProps`, `ScrollHeaderBarProps`, `ScrollHeaderCoverProps`, `ScrollHeaderLargeProps`, `ScrollHeaderMaterial`, `ScrollHeaderProps`, `ScrollHeaderSlot`, `ScrollHeaderSurface`

## Install

From npm (documented as text; not run by the pull script):

```bash
npm install panelui-native
```

Or scaffold a fresh Expo app with the upstream CLI (`npx create-panelui-app`, documented only — never run here), or copy this folder into your project and resolve the shared imports from `../../_shared/` (primitives, utils, hooks, icons, theme).

## Usage

```tsx
import { ScrollHeader } from 'panelui-native';
```

```tsx
<ScrollHeader />
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
