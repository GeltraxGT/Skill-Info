# TextAnimation (`text-animation`) — PanelUI Native

Five ways a piece of text or a number arrives.

- **Category:** Media and motion
- **Library:** PanelUI Native (`panelui-native@1.7.1`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/panelui/src/components/text-animation/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `expo-linear-gradient`, `react-native`, `react-native-reanimated`, `tailwind-variants`, `uniwind`
- **Internal imports:** `../../primitives/text`, `../../primitives/web-deps`, `../../utils/cn`
- **Exports:** `TextAnimation`, `TextAnimationCountingProps`, `TextAnimationProps`, `TextAnimationRotatingProps`, `TextAnimationScrollingProps`, `TextAnimationSlidingProps`, `TextAnimationTypingProps`

## Install

From npm (documented as text; not run by the pull script):

```bash
npm install panelui-native
```

Or scaffold a fresh Expo app with the upstream CLI (`npx create-panelui-app`, documented only — never run here), or copy this folder into your project and resolve the shared imports from `../../_shared/` (primitives, utils, hooks, icons, theme).

## Usage

```tsx
import { TextAnimation } from 'panelui-native';
```

```tsx
<TextAnimation />
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
