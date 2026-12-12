# Input (`input`) — PanelUI Native

Text field with label, description and error message.

- **Category:** Forms and input
- **Library:** PanelUI Native (`panelui-native@1.7.1`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/panelui/src/components/input/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `react-native`, `react-native-reanimated`, `tailwind-variants`, `uniwind`
- **Internal imports:** `../../hooks/use-keyboard-avoidance`, `../../icons`, `../../primitives/keyboard-avoider`, `../../primitives/refs`, `../../primitives/text`, `../label`, `./input-content-padding`
- **Exports:** `Input`, `InputProps`

## Install

From npm (documented as text; not run by the pull script):

```bash
npm install panelui-native
```

Or scaffold a fresh Expo app with the upstream CLI (`npx create-panelui-app`, documented only — never run here), or copy this folder into your project and resolve the shared imports from `../../_shared/` (primitives, utils, hooks, icons, theme).

## Usage

```tsx
import { Input } from 'panelui-native';
```

```tsx
<Input label="Email" placeholder="you@example.com" />

<Input variant="filled" size="lg" label="Workspace" isRequired />

<Input
  label="Description"
  placeholder="A short description"
  description="Shown on your public profile."
/>

<Input
  label="Email"
  value={email}
  onChangeText={setEmail}
  errorMessage={error}
/>

// Lifts clear of the software keyboard when it would be covered.
<Input avoidKeyboard label="Comment" placeholder="Say something…" />
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
