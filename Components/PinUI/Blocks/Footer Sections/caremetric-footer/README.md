# CareMetric Footer

Footer block. Green link columns over a giant, bleeding mark.

- **Type:** block
- **Category:** Footer Sections
- **Source:** https://pinui.xyz/blocx/caremetric-footer
- **Registry:** https://www.pinui.xyz/r/blocx/caremetric-footer.json
- **License:** MIT (see `../../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/blocx/caremetric-footer.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `CaremetricFooter.tsx` | `components/blocx/CaremetricFooter.tsx` | `components/blocx/CaremetricFooter.tsx` |
| `caremetric-footer.css` | `components/blocx/caremetric-footer.css` | `components/blocx/caremetric-footer.css` |
| `caremetric-mark.ts` | `components/blocx/caremetric-mark.ts` | `components/blocx/caremetric-mark.ts` |
| `logo.svg` | `public/blocx/caremetric-footer/logo.svg` | `public/blocx/caremetric-footer/logo.svg` |

## Dependencies

- npm: `geist`, `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { CaremetricFooter } from "@/components/blocx/CaremetricFooter";

export default function CaremetricFooterDemo() {
  return <CaremetricFooter />;
}
```
