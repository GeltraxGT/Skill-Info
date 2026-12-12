# Textarea (`textarea`) — PanelUI Native

Text field that runs to several lines, sized in rows.

- **Category:** Forms and input
- **Library:** PanelUI Native (`panelui-native@1.7.1`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/panelui/src/components/textarea/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `react-native`, `react-native-reanimated`, `tailwind-variants`, `uniwind`
- **Internal imports:** `../../hooks/use-keyboard-avoidance`, `../../primitives/keyboard-avoider`, `../../primitives/refs`, `../../primitives/text`, `../label`, `./textarea-disabled`
- **Exports:** `Textarea`, `TextareaProps`

## Install

From npm (documented as text; not run by the pull script):

```bash
npm install panelui-native
```

Or scaffold a fresh Expo app with the upstream CLI (`npx create-panelui-app`, documented only — never run here), or copy this folder into your project and resolve the shared imports from `../../_shared/` (primitives, utils, hooks, icons, theme).

## Usage

```tsx
import { Textarea } from 'panelui-native';
```

```tsx
<Textarea label="Notes" placeholder="Anything we should know?" />

<Textarea
  label="Bio"
  rows={3}
  description="Shown on your public profile."
/>

<Textarea
  autoGrow
  rows={2}
  maxRows={8}
  placeholder="Message"
/>

<Textarea
  label="Status"
  maxLength={280}
  showCount
  value={status}
  onChangeText={setStatus}
/>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
