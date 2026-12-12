# MessageComposer (`message-composer`)

A white rich text composer for a chat or a comment thread. A toolbar on top holds a text style menu (Title, Heading, Body, Small) that pours open with its rows sliding in and a pill gliding under the pointer, bold, italic, underline, bulleted and numbered lists, a quote and a code block, each lighting up while the caret is in that style, and a red bin that clears the message through a blur. The writing area grows with a spring as you write. Typing @ opens a list of people that inserts a mention chip (hovering a chip shows a small card with their photo, name and role), and an emoji button opens a small picker. Attachments show as thumbnails whose upload ring fills and turns into a check. The bottom bar holds attach, a voice note with a live timer, video, an AI polish that sweeps a shimmer across the text and rewrites it, a button that folds the toolbar away, and a split send button: the plane flies off as the message clears, and the chevron offers send now, send quietly and schedule. Schedule slides over to quick times (in an hour, this evening, tomorrow morning, Monday morning) and on to a small calendar with time slots; once a time is set, a chip shows when it sends (tap to change it, or cancel it) and the button turns into Schedule with a clock that winds away as it goes. Edge cases have their own states: a send that fails leaves the message and its files where they are, with a red notice and Retry, a file that fails to upload turns red with its own Retry, a character limit shows a counter and holds Send while over, offline shows an amber notice, and a locked composer dims and says why.

- **Category:** Forms
- **Trigger:** type (plus press). Enter sends and Shift with Enter makes a new line; inside a list, a quote or code, Enter makes a new line and Cmd or Ctrl with Enter sends. Bold, italic and underline also work with their usual shortcuts, menus work with the arrow keys and Escape, and paste always comes in as plain text. Reduced motion keeps every state without movement.
- **Engine:** Motion
- **npm packages:** clsx, lucide-react, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/message-composer
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `message-composer.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx lucide-react motion tailwind-merge
```

## Usage

```tsx
import { MessageComposer } from "@/components/message-composer";

export default function Thread() {
  return (
    <MessageComposer
      people={team}
      onSend={(message) => api.post(channelId, message)}
      onUpload={(file, progress) => uploadFile(file, progress)}
      onEnhance={(text) => ai.rewrite(text)}
    />
  );
}
```

## Props

| Prop                 | Type                                  | Default            |                                                          |
| -------------------- | ------------------------------------- | ------------------ | -------------------------------------------------------- |
| `defaultValue`       | `string`                              | `""`               | Starting text; lines become paragraphs, `@id` a chip     |
| `placeholder`        | `string`                              | a short hint       | Shown while the message is empty                         |
| `people`             | `ComposerPerson[]`                    | five sample people | Offered after typing @ (`id`, `name`, `title`, `avatar`) |
| `defaultAttachments` | `ComposerAttachment[]`                | `[]`               | Upload when the composer comes into view; `failed: true` shows one as failed with a Retry |
| `toolbar`            | `boolean`                             | `true`             | Show the formatting toolbar at first                     |
| `maxHeight`          | `number`                              | `240`              | The writing area grows up to this, then scrolls          |
| `onSend`             | `(message) => void \| Promise`        |                    | Gets `html`, `text`, `mentions`, `attachments`, `mode`, and `sendAt` when scheduled; throw or reject and the message stays, with Retry |
| `maxLength`          | `number`                              |                    | Most characters; a counter shows near the limit and Send waits while over |
| `offline`            | `boolean`                             | `false`            | Shows an amber notice and holds Send                     |
| `disabled`           | `boolean \| string`                   | `false`            | Locks the composer; a string says why                    |
| `onUpload`           | `(file, progress) => Promise<void>`   | pretends to upload | Report progress from 0 to 1                              |
| `onEnhance`          | `(text) => string \| Promise<string>` | tidies the text    | The AI button; mentions come and go as `@id`             |
| `onVideo`            | `() => void`                          | adds a sample clip | The video button                                         |
| `onChange`           | `(text) => void`                      |                    | The message as plain text                                |
| `className`          | `string`                              |                    | Placement and width                                      |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
