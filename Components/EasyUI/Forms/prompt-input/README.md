# Prompt Input

A production-ready AI chat composer with an auto-growing textarea, streaming stop control, attachment chips with drag-and-drop and paste, an accessible model picker, prompt history, and keyboard-first send behavior.

_Chat composer with streaming stop, attachments, model picker, and prompt history_

- **Category:** Forms
- **Source:** https://easyui.site/components/prompt-input
- **Registry:** https://easyui.site/r/prompt-input.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/PromptInput.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-11-11
- **Badges:** AI, Composer, Attachments, Accessible

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/prompt-input
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/prompt-input.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `prompt-input.tsx` | `src/components/ui/PromptInput.tsx` | `components/ui/prompt-input.tsx` | registry:ui |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Auto-growing textarea measured by a hidden mirror so it glides open and closed
- Send button morphs into a Stop button with an orbital progress ring while streaming
- Attachment button, drag-and-drop zone, and paste handling with chips, previews, and size/type limits
- Accessible model picker listbox with typeahead, keyboard navigation, and automatic drop-up/down placement
- Enter to send, Shift+Enter for a new line, Cmd/Ctrl+Enter always sends, and Escape stops a reply
- Arrow-up prompt history recall with draft restoration when moving back down
- IME-safe key handling, iOS zoom-safe 16px input text, safe-area padding, and light/dark styling
- Imperative handle for focus, clear, setValue, and attaching files from outside the composer

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `onSend` | `(payload: PromptSubmit) => void \| Promise<void>` | `undefined` | Called when the user sends. Throw or reject to put the message back in the box |
| `streaming` | `boolean` | `false` | While true the send button becomes a Stop button and Escape stops the reply |
| `onStop` | `() => void` | `undefined` | Callback fired when the user stops a streaming response |
| `models` | `PromptModel[]` | `DEFAULT_MODELS` | Models rendered in the accessible model picker listbox |
| `model` | `string` | `undefined` | Controlled model id |
| `defaultModel` | `string` | `undefined` | Initial model id when uncontrolled (defaults to the first model) |
| `onModelChange` | `(id: string) => void` | `undefined` | Callback fired when the selected model changes |
| `placeholder` | `string` | `'Message the assistant…'` | Placeholder text for the textarea |
| `maxLength` | `number` | `8000` | Maximum character count before the message is flagged as over the limit |
| `maxHeight` | `number` | `224` | Tallest the textarea grows in pixels before it starts scrolling |
| `allowAttachments` | `boolean` | `true` | Enables the attach button, drag-and-drop, and paste file handling |
| `maxFiles` | `number` | `5` | Maximum number of attachments allowed at once |
| `maxFileSizeMB` | `number` | `10` | Maximum size per attachment in megabytes |
| `accept` | `string` | `undefined` | Accepted file types using the same format as an input accept attribute |
| `disabled` | `boolean` | `false` | Disables the composer and all of its controls |
| `autoFocus` | `boolean` | `false` | Focuses the textarea when the component mounts |
| `enterToSend` | `boolean` | `desktop only` | Enter sends and Shift+Enter adds a line. Defaults to true on fine pointers and false on touch devices. Cmd/Ctrl+Enter always sends |
| `actions` | `ReactNode` | `undefined` | Extra buttons rendered next to the model picker |
| `hint` | `ReactNode \| false` | `keyboard hint` | Footer line under the box. Pass false to hide it |
| `safeArea` | `boolean` | `false` | Pads the bottom for the iPhone home indicator when pinned to the screen bottom |
| `className` | `string` | `undefined` | Custom Tailwind class names for the outer wrapper |

## Accessibility

- The textarea exposes an aria-label plus an aria-describedby hint and reports errors through role="alert" and aria-live
- The model picker is a focusable listbox with aria-activedescendant, Home/End, arrow, typeahead, and Escape handling
- Send and Stop share one labelled button and report the character count through aria-live near the limit
- Attachment removal buttons include the file name in their aria-label, and drag-and-drop has a visible drop overlay
- All motion respects prefers-reduced-motion, including the textarea growth, chips, and streaming glow

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { PromptInput, type PromptSubmit } from "@/components/ui/prompt-input";

export function Demo() {
  const models = [
    { id: "fast", name: "Fast", description: "Quick answers", badge: "Fast" },
    { id: "reasoning", name: "Reasoning", description: "Thinks longer", badge: "Deep" },
  ];

  const handleSend = async ({ text, files, model }: PromptSubmit) => {
    await fetch("/api/chat", {
      method: "POST",
      body: JSON.stringify({ text, files: files.map((f) => f.name), model: model?.id }),
    });
  };

  return (
    <PromptInput
      onSend={handleSend}
      models={models}
      streaming={false}
      onStop={() => {}}
      placeholder="Message the assistant…"
      safeArea
    />
  );
}
```
