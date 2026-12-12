# Checkbox (`checkbox`) — PanelUI Native

Animated checkbox, as a row or a selectable card.

- **Category:** Forms and input
- **Library:** PanelUI Native (`panelui-native@1.7.1`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/panelui/src/components/checkbox/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `react-native`, `react-native-reanimated`, `tailwind-variants`, `uniwind`
- **Internal imports:** `../../icons`, `../../primitives/refs`, `../../primitives/text`
- **Exports:** `Checkbox`, `CheckboxProps`, `CheckboxSize`

## Install

From npm (documented as text; not run by the pull script):

```bash
npm install panelui-native
```

Or scaffold a fresh Expo app with the upstream CLI (`npx create-panelui-app`, documented only — never run here), or copy this folder into your project and resolve the shared imports from `../../_shared/` (primitives, utils, hooks, icons, theme).

## Usage

```tsx
import { Checkbox } from 'panelui-native';
```

```tsx
<Checkbox
  checked={accepted}
  onCheckedChange={setAccepted}
  label="Marketing & promotions"
  description="Special offers and exclusive deals"
/>

<Checkbox
  variant="card"
  checked={plan === 'pro'}
  onCheckedChange={() => setPlan('pro')}
  label="Pro"
  description="Advanced analytics and priority support."
/>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
