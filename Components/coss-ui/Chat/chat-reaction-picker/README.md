# Chat Reaction Picker (`chat-reaction-picker`)

Chat Reaction Picker — part of the coss ui chat component set; see `_shared/chat-demo/` for a full assembled conversation.

- **Category:** Chat
- **Library:** cosscom/ui (MIT)
- **Source:** https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/packages/ui/src/chat/chat-reaction-picker.tsx
- **Fetched:** 2026-12-12 at commit `30e2d2bc4fdfa71087dd9d14cb309323023e7fd2`
- **npm dependencies:** `lucide-react`
- **Imports from this library:** `./hooks/use-chat-popup-dismissal`, `@coss/ui/components/button`, `@coss/ui/components/popover`, `@coss/ui/components/toolbar`, `@coss/ui/components/tooltip`
- **Exports:** `ChatReactionPickerProps`, `ChatReactionPicker`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @coss/chat
```

Or copy `chat-reaction-picker.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared files in `_shared/` (the `cn` helper in `_shared/lib/utils.ts`, composer/chat hooks and lib files, and the theme in `_shared/styles/globals.css`) resolve where the `@coss/ui/...` imports expect them.

## Usage

Upstream ships no example for this component yet. Import it with:

```tsx
import { ChatReactionPicker } from "@/components/chat/chat-reaction-picker"
```

## License

MIT, from [cosscom/ui](https://github.com/cosscom/ui). See `../../LICENSE-coss-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
