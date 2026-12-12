# Select (`select`) — PanelUI Native

Picker shown in a bottom sheet, expanded in place, or floating over the page.

- **Category:** Forms and input
- **Library:** PanelUI Native (`panelui-native@1.7.1`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/panelui/src/components/select/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `react-native`, `react-native-reanimated`, `react-native-safe-area-context`, `tailwind-variants`, `uniwind`
- **Internal imports:** `../../hooks/use-back-handler`, `../../icons`, `../../native`, `../../primitives/portal`, `../../primitives/refs`, `../../primitives/text`, `../../utils/cn`, `../bottom-sheet`, `../input-group`, `./native-select-contract`
- **Exports:** `Select`, `SelectGroupProps`, `SelectItemProps`, `SelectPresentation`, `SelectProps`, `SelectSheetProps`, `SelectSize`, `useSelectSearch`

## Install

From npm (documented as text; not run by the pull script):

```bash
npm install panelui-native
```

Or scaffold a fresh Expo app with the upstream CLI (`npx create-panelui-app`, documented only — never run here), or copy this folder into your project and resolve the shared imports from `../../_shared/` (primitives, utils, hooks, icons, theme).

## Usage

```tsx
import { Select } from 'panelui-native';
```

```tsx
<Select />
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
