# Chips

A selection list of 3D chips that press into the surface.

- **Type:** component
- **Category:** Inputs & controls
- **Source:** https://pinui.xyz/components/chips
- **Registry:** https://www.pinui.xyz/r/chips.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/chips.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `Chips.tsx` | `components/pinui/Chips.tsx` | `components/pinui/Chips.tsx` |
| `chips.css` | `components/pinui/chips.css` | `components/pinui/chips.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { Chips } from "@/components/pinui/Chips";

export default function ChipsDemo() {
  return <Chips />;
}
```
