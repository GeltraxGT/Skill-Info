# Emoji Picker (`emoji-picker`) — PanelUI Web

Every emoji on a sphere that turns under the hand, with its search bent round it.

- **Category:** Forms and input
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/emoji-picker/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** `./emojis`, `./sphere`
- **Exports:** `EmojiCategory`, `EmojiChoice`, `EmojiPicker`, `EmojiPickerContent`, `EmojiPickerContentProps`, `EmojiPickerDial`, `EmojiPickerDialProps`, `EmojiPickerFan`, `EmojiPickerFanProps`, `EmojiPickerField`, `EmojiPickerFieldProps`, `EmojiPickerPanel`, `EmojiPickerPanelProps`, `EmojiPickerProps`, `EmojiPickerReactions`, `EmojiPickerReactionsProps`, `EmojiPickerSphere`, `EmojiPickerSphereProps`, `EmojiPickerTrigger`, `EmojiPickerTriggerProps`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/emoji-picker
```

Or from npm as `panelui-web/emoji-picker`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Emoji Picker } from "@/components/panelui/emoji-picker"
```

```tsx
<EmojiPicker onSelect={({ emoji }) => setText(text + emoji)}>
  <EmojiPicker.Field value={text} onChange={(event) => setText(event.target.value)} placeholder="Message">
    <EmojiPicker.Trigger />
  </EmojiPicker.Field>
  <EmojiPicker.Content>
    <EmojiPicker.Sphere />
  </EmojiPicker.Content>
</EmojiPicker>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
