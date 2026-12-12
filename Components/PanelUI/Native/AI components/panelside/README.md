# Panelside (`panelside`) — PanelUI Native

Navigation panel that moves the app aside instead of covering it.

- **Category:** AI components
- **Library:** PanelUI Native (`panelui-native@1.7.1`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/panelui/src/components/panelside/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@hugeicons/core-free-icons`, `@hugeicons/react-native`, `expo-linear-gradient`, `react-native`, `react-native-gesture-handler`, `react-native-reanimated`, `react-native-safe-area-context`, `tailwind-variants`, `uniwind`
- **Internal imports:** `../../hooks/use-back-handler`, `../../hooks/use-direction`, `../../icons`, `../../primitives/animated-pressable`, `../../primitives/text`, `../../primitives/web-deps`, `../../utils/cn`, `../../utils/haptics`, `../button`, `../menu`
- **Exports:** `Panelside`, `PanelsideActionProps`, `PanelsideContentProps`, `PanelsideControlVariant`, `PanelsideCtaProps`, `PanelsideCtaSize`, `PanelsideFooterProps`, `PanelsideGroupLabelProps`, `PanelsideGroupProps`, `PanelsideHeaderProps`, `PanelsideItemActionsProps`, `PanelsideItemBadgeProps`, `PanelsideItemIconProps`, `PanelsideItemLabelProps`, `PanelsideItemProps`, `PanelsideItemSize`, `PanelsideMode`, `PanelsidePageProps`, `PanelsidePagesProps`, `PanelsidePanelProps`, `PanelsideProps`, `PanelsideSceneProps`, `PanelsideSearchProps`, `PanelsideSearchTriggerProps`, `PanelsideSurface`, `PanelsideSwipeFrom`, `PanelsideTriggerProps`, `UsePanelsideResult`, `usePanelside`

## Install

From npm (documented as text; not run by the pull script):

```bash
npm install panelui-native
```

Or scaffold a fresh Expo app with the upstream CLI (`npx create-panelui-app`, documented only — never run here), or copy this folder into your project and resolve the shared imports from `../../_shared/` (primitives, utils, hooks, icons, theme).

## Usage

```tsx
import { Panelside } from 'panelui-native';
```

```tsx
<Panelside />
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
