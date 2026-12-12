# Shimmer (`shimmer`) — PanelUI Native

Animated highlight sweeping across content.

- **Category:** AI components
- **Library:** PanelUI Native (`panelui-native@1.7.1`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/panelui/src/components/shimmer/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@react-native-masked-view/masked-view`, `expo-linear-gradient`, `react-native`, `react-native-reanimated`, `uniwind`
- **Internal imports:** `../../hooks/use-direction`, `../../primitives/text`, `../../utils/cn`
- **Exports:** `Shimmer`, `ShimmerProps`

## Install

From npm (documented as text; not run by the pull script):

```bash
npm install panelui-native
```

Or scaffold a fresh Expo app with the upstream CLI (`npx create-panelui-app`, documented only — never run here), or copy this folder into your project and resolve the shared imports from `../../_shared/` (primitives, utils, hooks, icons, theme).

## Usage

```tsx
import { Shimmer } from 'panelui-native';
```

```tsx
<Shimmer>Thinking…</Shimmer>

<Shimmer duration={1400} textClassName="text-lg font-medium">
  Generating response…
</Shimmer>

// Mask arbitrary content instead of a string.
<Shimmer as="view" className="w-full gap-2">
  <Skeleton className="h-4 w-3/4" />
  <Skeleton className="h-4 w-full" />
</Shimmer>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
