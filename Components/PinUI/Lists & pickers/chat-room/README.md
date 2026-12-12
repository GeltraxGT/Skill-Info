# Chat Room

A stack of faces that morphs into a voice chat card, and back.

- **Type:** component
- **Category:** Lists & pickers
- **Source:** https://pinui.xyz/components/chat-room
- **Registry:** https://www.pinui.xyz/r/chat-room.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/chat-room.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `ChatRoom.tsx` | `components/pinui/ChatRoom.tsx` | `components/pinui/ChatRoom.tsx` |
| `chat-room.css` | `components/pinui/chat-room.css` | `components/pinui/chat-room.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { ChatRoom } from "@/components/pinui/ChatRoom";

export default function ChatRoomDemo() {
  return <ChatRoom />;
}
```
