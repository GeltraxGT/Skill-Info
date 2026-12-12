# Chat

A production-grade conversational chat component with thread history sidebar, rich message rendering, status indicators, file attachments, and auto-expanding composer.

_Production-ready conversation interface with history sidebar and composer_

- **Category:** Feedback
- **Source:** https://easyui.site/components/chat
- **Registry:** https://easyui.site/r/chat.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/Chat.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-21
- **Badges:** Chat, AI, Messaging, Interactive

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/chat
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/chat.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `chat.tsx` | `src/components/ui/Chat.tsx` | `components/ui/chat.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Complete conversational layout with optional historical threads sidebar and responsive mobile drawer
- Rich message components supporting user, assistant, and system roles with timestamps and avatars
- Built-in file and image attachment upload system with chips, sizes, and removal actions
- Auto-expanding multiline composer with Enter-to-send and Shift+Enter for newline shortcuts
- Message delivery states: sending, sent, delivered, failed (with retry), and streaming
- Accessible action triggers for copying message content and managing conversation state

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `messages` | `ChatMessageItem[]` | `[]` | Array of chat message records including role, content, author, and attachments |
| `onSendMessage` | `(content: string, attachments?: ChatAttachment[]) => void` | `undefined` | Callback fired when the user submits a message via composer |
| `isGenerating` | `boolean` | `false` | Disables composer and shows loading status while the assistant is synthesizing an answer |
| `threads` | `ChatConversationThread[]` | `undefined` | Optional list of historical conversations displayed in the sidebar |
| `activeThreadId` | `string` | `undefined` | ID of the currently selected conversation thread |
| `onSelectThread` | `(threadId: string) => void` | `undefined` | Callback fired when a user selects a thread from the history sidebar |
| `onNewChat` | `() => void` | `undefined` | Callback fired when the user clicks the New Conversation button |
| `onClearChat` | `() => void` | `undefined` | Callback fired when the user clicks the clear chat history button |
| `className` | `string` | `undefined` | Custom Tailwind class names for styling overrides |

## Accessibility

- Keyboard navigable message history and composer with standard Enter and Shift+Enter keybindings
- Composer textarea provides clear accessible placeholders, labels, and aria-describedby hints
- Mobile sidebar features focus isolation, escape key dismissal, and backdrop overlay click handlers
- Action buttons include aria-label descriptors for screen reader compatibility

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { Chat, type ChatMessageItem } from "@/components/ui/chat";

export function Demo() {
  const messages: ChatMessageItem[] = [
    { id: '1', role: 'user', content: 'Can you show me how to style EasyUI tables?', timestamp: '10:40 AM' },
    { id: '2', role: 'assistant', content: 'Certainly! EasyUI tables use the semantic --border and --surface tokens.', timestamp: '10:41 AM' },
  ];

  return (
    <Chat
      messages={messages}
      onSendMessage={(text) => console.log('Send:', text)}
    />
  );
}
```
