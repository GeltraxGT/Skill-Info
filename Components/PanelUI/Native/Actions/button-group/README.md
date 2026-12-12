# ButtonGroup (`button-group`) — PanelUI Native

Several buttons drawn as one control — a segmented run, a split action, a toolbar.

- **Category:** Actions
- **Library:** PanelUI Native (`panelui-native@1.7.1`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/panelui/src/components/button-group/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `react-native`, `tailwind-variants`
- **Internal imports:** `../../primitives/refs`, `../button`
- **Exports:** `ButtonGroup`, `ButtonGroupOrientation`, `ButtonGroupProps`

## Install

From npm (documented as text; not run by the pull script):

```bash
npm install panelui-native
```

Or scaffold a fresh Expo app with the upstream CLI (`npx create-panelui-app`, documented only — never run here), or copy this folder into your project and resolve the shared imports from `../../_shared/` (primitives, utils, hooks, icons, theme).

## Usage

```tsx
import { ButtonGroup } from 'panelui-native';
```

```tsx
<ButtonGroup variant="outline">
  <Button startContent={<PencilIcon size={16} />}>Rename</Button>
  <Button startContent={<CopyIcon size={16} />}>Duplicate</Button>
  <Button startContent={<TrashIcon size={16} />} disabled>Remove</Button>
</ButtonGroup>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
