# Orbit Hero

Hero Section block. Space hero with a live, turning WebGL Earth.

- **Type:** block
- **Category:** Hero Sections
- **Source:** https://pinui.xyz/blocx/orbit-hero
- **Registry:** https://www.pinui.xyz/r/blocx/orbit-hero.json
- **License:** MIT (see `../../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/blocx/orbit-hero.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `OrbitHero.tsx` | `components/blocx/OrbitHero.tsx` | `components/blocx/OrbitHero.tsx` |
| `orbit-hero.css` | `components/blocx/orbit-hero.css` | `components/blocx/orbit-hero.css` |
| `orbit-globe.ts` | `components/blocx/orbit-globe.ts` | `components/blocx/orbit-globe.ts` |

## Dependencies

- npm: `geist`, `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { OrbitHero } from "@/components/blocx/OrbitHero";

export default function OrbitHeroDemo() {
  return <OrbitHero />;
}
```
