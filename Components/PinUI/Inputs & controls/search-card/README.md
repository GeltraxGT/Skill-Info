# Search Card

A centred search bar that rises and morphs open into a card of recent searches.

- **Type:** component
- **Category:** Inputs & controls
- **Source:** https://pinui.xyz/components/search-card
- **Registry:** https://www.pinui.xyz/r/search-card.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/search-card.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `SearchCard.tsx` | `components/pinui/SearchCard.tsx` | `components/pinui/SearchCard.tsx` |
| `search-card.css` | `components/pinui/search-card.css` | `components/pinui/search-card.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { SearchCard } from "@/components/pinui/SearchCard";

export default function SearchCardDemo() {
  return <SearchCard />;
}
```
