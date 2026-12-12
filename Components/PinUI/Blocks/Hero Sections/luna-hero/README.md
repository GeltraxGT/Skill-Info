# Luna Hero

Hero Section block. Pixel storefront hero with a floating mega menu.

- **Type:** block
- **Category:** Hero Sections
- **Source:** https://pinui.xyz/blocx/luna-hero
- **Registry:** https://www.pinui.xyz/r/blocx/luna-hero.json
- **License:** MIT (see `../../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/blocx/luna-hero.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `LunaHero.tsx` | `components/blocx/LunaHero.tsx` | `components/blocx/LunaHero.tsx` |
| `LunaNavbar.tsx` | `components/blocx/LunaNavbar.tsx` | `components/blocx/LunaNavbar.tsx` |
| `luna-catalog.ts` | `components/blocx/luna-catalog.ts` | `components/blocx/luna-catalog.ts` |
| `luna-hero.css` | `components/blocx/luna-hero.css` | `components/blocx/luna-hero.css` |

## Dependencies

- npm: `@base-ui/react`, `@phosphor-icons/react`, `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { LunaHero } from "@/components/blocx/LunaHero";

export default function LunaHeroDemo() {
  return <LunaHero />;
}
```
