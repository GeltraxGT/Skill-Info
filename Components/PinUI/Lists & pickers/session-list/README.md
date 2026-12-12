# Count down

A session broken into blocks, counting down in real time.

- **Type:** component
- **Category:** Lists & pickers
- **Source:** https://pinui.xyz/components/session-list
- **Registry:** https://www.pinui.xyz/r/session-list.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/session-list.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `SessionList.tsx` | `components/pinui/SessionList.tsx` | `components/pinui/SessionList.tsx` |
| `session-list.css` | `components/pinui/session-list.css` | `components/pinui/session-list.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { SessionList } from "@/components/pinui/SessionList";

export default function SessionListDemo() {
  return <SessionList />;
}
```
