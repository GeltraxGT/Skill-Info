# Presence Cards

Two cards on a shared canvas, worked on live by four people at once.

- **Type:** component
- **Category:** Cards & widgets
- **Source:** https://pinui.xyz/components/presence-cards
- **Registry:** https://www.pinui.xyz/r/presence-cards.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/presence-cards.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `PresenceCards.tsx` | `components/pinui/PresenceCards.tsx` | `components/pinui/PresenceCards.tsx` |
| `presence-cards.css` | `components/pinui/presence-cards.css` | `components/pinui/presence-cards.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { PresenceCards } from "@/components/pinui/PresenceCards";

export default function PresenceCardsDemo() {
  return <PresenceCards />;
}
```
