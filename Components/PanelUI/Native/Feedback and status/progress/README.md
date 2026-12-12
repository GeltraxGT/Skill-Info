# Progress (`progress`) — PanelUI Native

Determinate and indeterminate progress bar.

- **Category:** Feedback and status
- **Library:** PanelUI Native (`panelui-native@1.7.1`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/panelui/src/components/progress/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `empty and going nowhere`, `react-native`, `react-native-reanimated`, `tailwind-variants`
- **Internal imports:** `../../hooks/use-direction`, `../../primitives/refs`, `../../primitives/text`, `../../utils/cn`
- **Exports:** `Progress`, `ProgressProps`

## Install

From npm (documented as text; not run by the pull script):

```bash
npm install panelui-native
```

Or scaffold a fresh Expo app with the upstream CLI (`npx create-panelui-app`, documented only — never run here), or copy this folder into your project and resolve the shared imports from `../../_shared/` (primitives, utils, hooks, icons, theme).

## Usage

```tsx
import { Progress } from 'panelui-native';
```

```tsx
<Progress value={uploaded} />
<Progress value={70} color="success" size="lg" />
<Progress value={1250} maxValue={2000} label="Budget" showValueLabel />
<Progress indeterminate color="info" />
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
