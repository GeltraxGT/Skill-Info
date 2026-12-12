# Message Scroller (`message-scroller`)

A chat scroll container that anchors turns, opens saved transcripts, follows streamed responses, loads history without jumping, and jumps to any message.

- **Category:** Messaging
- **Library:** shadcn-ui/ui (MIT)
- **Source:** https://github.com/shadcn-ui/ui/blob/c666d3cf934de461faf5ebfb24717cf06ab3bbd5/apps/v4/registry/new-york-v4/ui/message-scroller.tsx
- **Fetched:** 2026-12-12 at commit `c666d3cf934de461faf5ebfb24717cf06ab3bbd5`
- **npm dependencies:** `@shadcn/react`, `cn`, `lucide-react`
- **Imports from this library:** `@/registry/new-york-v4/ui/button`
- **Exports:** `MessageScrollerProvider`, `MessageScroller`, `MessageScrollerViewport`, `MessageScrollerContent`, `MessageScrollerItem`, `MessageScrollerButton`, `useMessageScroller`, `useMessageScrollerScrollable`, `useMessageScrollerVisibility`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add message-scroller
```

Or copy `message-scroller.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared `cn` helper (`_shared/lib/utils.ts`, backed by the `cn` package) and any sibling components named in the imports resolve in your project.

## Usage

Upstream ships no example for this component yet. Import it with:

```tsx
import { MessageScroller } from "@/components/ui/message-scroller"
```

## License

MIT, from [shadcn-ui/ui](https://github.com/shadcn-ui/ui). See `../../LICENSE-shadcn-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
