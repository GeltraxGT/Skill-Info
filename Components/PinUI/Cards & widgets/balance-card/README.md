# Balance Card

A counting balance, a liquid currency selector and a drawer that settles.

- **Type:** component
- **Category:** Cards & widgets
- **Source:** https://pinui.xyz/components/balance-card
- **Registry:** https://www.pinui.xyz/r/balance-card.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/balance-card.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `BalanceCard.tsx` | `components/pinui/BalanceCard.tsx` | `components/pinui/BalanceCard.tsx` |
| `balance-card.css` | `components/pinui/balance-card.css` | `components/pinui/balance-card.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { BalanceCard } from "@/components/pinui/BalanceCard";

export default function BalanceCardDemo() {
  return <BalanceCard />;
}
```
