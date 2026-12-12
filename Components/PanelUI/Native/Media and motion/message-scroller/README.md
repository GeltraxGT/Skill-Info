# MessageScroller (`message-scroller`) — PanelUI Native

Scroll behaviour a chat transcript needs.

- **Category:** Media and motion
- **Library:** PanelUI Native (`panelui-native@1.7.1`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/panelui/src/components/message-scroller/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `react-native`, `react-native-reanimated`, `uniwind`
- **Internal imports:** `../../icons`, `../../primitives/animated-pressable`, `../../primitives/refs`, `../../primitives/text`, `../../utils/cn`, `./message-scroller-math`
- **Exports:** `MessageScroller`, `MessageScrollerButtonProps`, `MessageScrollerContentProps`, `MessageScrollerItemProps`, `MessageScrollerListItem`, `MessageScrollerListProps`, `MessageScrollerPosition`, `MessageScrollerProps`, `MessageScrollerViewportProps`, `useMessageScroller`, `useMessageScrollerVisibility`

## Install

From npm (documented as text; not run by the pull script):

```bash
npm install panelui-native
```

Or scaffold a fresh Expo app with the upstream CLI (`npx create-panelui-app`, documented only — never run here), or copy this folder into your project and resolve the shared imports from `../../_shared/` (primitives, utils, hooks, icons, theme).

## Usage

```tsx
import { MessageScroller } from 'panelui-native';
```

```tsx
<MessageScroller autoScroll className="flex-1">
  <MessageScroller.List
    data={messages}
    renderItem={({ item }) => <Message>{item.body}</Message>}
  />
  <MessageScroller.Button />
</MessageScroller>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
