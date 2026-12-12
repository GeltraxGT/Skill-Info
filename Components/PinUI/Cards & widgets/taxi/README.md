# Taxi

Hail a cab in one tap, and ride the whole trip on one card.

- **Type:** component
- **Category:** Cards & widgets
- **Source:** https://pinui.xyz/components/taxi
- **Registry:** https://www.pinui.xyz/r/taxi.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/taxi.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `Taxi.tsx` | `components/pinui/Taxi.tsx` | `components/pinui/Taxi.tsx` |
| `taxi.css` | `components/pinui/taxi.css` | `components/pinui/taxi.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { Taxi } from "@/components/pinui/Taxi";

export default function TaxiDemo() {
  return <Taxi />;
}
```
