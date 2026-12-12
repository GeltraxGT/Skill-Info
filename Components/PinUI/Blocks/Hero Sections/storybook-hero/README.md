# Storybook Hero

Hero Section block. A parchment hero with a glowing cottage in an arch.

- **Type:** block
- **Category:** Hero Sections
- **Source:** https://pinui.xyz/blocx/storybook-hero
- **Registry:** https://www.pinui.xyz/r/blocx/storybook-hero.json
- **License:** MIT (see `../../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/blocx/storybook-hero.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `StorybookHero.tsx` | `components/blocx/StorybookHero.tsx` | `components/blocx/StorybookHero.tsx` |
| `storybook-hero.css` | `components/blocx/storybook-hero.css` | `components/blocx/storybook-hero.css` |
| `logo.svg` | `public/blocx/storybook-hero/logo.svg` | `public/blocx/storybook-hero/logo.svg` |

## Dependencies

- npm: none
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { StorybookHero } from "@/components/blocx/StorybookHero";

export default function StorybookHeroDemo() {
  return <StorybookHero />;
}
```
