# Focus Cards

Image grid where the hovered card stays sharp while the others blur and step back.

- **Type:** component
- **Category:** Cards & Layout
- **Size:** 1.5 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/focus-cards
- **Registry:** https://velora.colorlib.com/r/focus-cards.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/focus-cards.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/focus-cards
```

## Files

- `focus-cards.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### FocusCards
- `cards: FocusCard[]` — The cards, in order
- `cardClassName?: string` — Extra classes for every card, e.g. a different aspect ratio
- …and every `React.HTMLAttributes<HTMLUListElement>` prop

## Accessibility

- Reduced motion: Cards no longer shrink or zoom, and the blur and title fade switch instantly instead of transitioning.
- Keyboard: Each card is a tab stop (a link when it has an href, otherwise a focusable figure); keyboard focus triggers the same sharp-card, blurred-siblings state as hover and reveals the title.
- Screen readers: Cards are list items; titles are real text that is read even while visually hidden, links are named by the title, and images use the optional alt (empty by default).

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { FocusCards } from "@/components/velora/focus-cards";

const photo = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=800&q=70&auto=format&fit=crop`;

const cards = [
  { title: "Forest light", src: photo("1441974231531-c6227db76b6e") },
  { title: "Canopy walk", src: photo("1447752875215-b2761acb3c5d") },
  { title: "Moraine Lake", src: photo("1493246507139-91e8fad9978e") },
  { title: "Highland morning", src: photo("1470071459604-3b5ec3a7fe05") },
  { title: "Night summit", src: photo("1485470733090-0aae1788d5af") },
  { title: "Valley of mist", src: photo("1469474968028-56623f02e42e") },
];

export default function FocusCardsDemo() {
  return <FocusCards cards={cards} className="w-full max-w-3xl" />;
}
```
