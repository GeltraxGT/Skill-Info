# Reader Card

A story card that scrolls in place and morphs into a liquid-glass reader.

- **Type:** component
- **Category:** Cards & widgets
- **Source:** https://pinui.xyz/components/reader-card
- **Registry:** https://www.pinui.xyz/r/reader-card.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/reader-card.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `ReaderCard.tsx` | `components/pinui/ReaderCard.tsx` | `components/pinui/ReaderCard.tsx` |
| `reader-card-glass.ts` | `components/pinui/reader-card-glass.ts` | `components/pinui/reader-card-glass.ts` |
| `reader-card.css` | `components/pinui/reader-card.css` | `components/pinui/reader-card.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { ReaderCard } from "@/components/pinui/ReaderCard";

export default function ReaderCardDemo() {
  return <ReaderCard />;
}
```
