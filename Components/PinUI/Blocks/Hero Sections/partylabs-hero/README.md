# iPartyLabs Hero

Hero Section block. A headline floating in a field of party photos.

- **Type:** block
- **Category:** Hero Sections
- **Source:** https://pinui.xyz/blocx/partylabs-hero
- **Registry:** https://www.pinui.xyz/r/blocx/partylabs-hero.json
- **License:** MIT (see `../../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/blocx/partylabs-hero.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `PartylabsHero.tsx` | `components/blocx/PartylabsHero.tsx` | `components/blocx/PartylabsHero.tsx` |
| `partylabs-hero.css` | `components/blocx/partylabs-hero.css` | `components/blocx/partylabs-hero.css` |

## Dependencies

- npm: `geist`, `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { PartylabsHero } from "@/components/blocx/PartylabsHero";

export default function PartylabsHeroDemo() {
  return <PartylabsHero />;
}
```
