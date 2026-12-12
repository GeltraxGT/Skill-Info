# Swap Card

A token swap card where every number rolls and the button is liquid.

- **Type:** component
- **Category:** Cards & widgets
- **Source:** https://pinui.xyz/components/swap-card
- **Registry:** https://www.pinui.xyz/r/swap-card.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/swap-card.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `SwapCard.tsx` | `components/pinui/SwapCard.tsx` | `components/pinui/SwapCard.tsx` |
| `swap-card.css` | `components/pinui/swap-card.css` | `components/pinui/swap-card.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { SwapCard } from "@/components/pinui/SwapCard";

export default function SwapCardDemo() {
  return <SwapCard />;
}
```
