# Add To Cart

A product card that is only a photo until you open it.

- **Type:** component
- **Category:** Cards & widgets
- **Source:** https://pinui.xyz/components/cart-card
- **Registry:** https://www.pinui.xyz/r/cart-card.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/cart-card.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `CartCard.tsx` | `components/pinui/CartCard.tsx` | `components/pinui/CartCard.tsx` |
| `cart-card.css` | `components/pinui/cart-card.css` | `components/pinui/cart-card.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { CartCard } from "@/components/pinui/CartCard";

export default function CartCardDemo() {
  return <CartCard />;
}
```
