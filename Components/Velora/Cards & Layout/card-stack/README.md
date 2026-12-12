# Card Stack

Deck that shuffles the top card to the back on a timer.

- **Type:** component
- **Category:** Cards & Layout
- **Size:** 1.2 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/card-stack
- **Registry:** https://velora.colorlib.com/r/card-stack.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/card-stack.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/card-stack
```

## Files

- `card-stack.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### CardStack
- `items: { id: string | number; content: React.ReactNode }[]` — Each entry becomes one card; the first is on top
- `interval?: number` (default `4`) — Seconds between automatic shuffles; 0 disables
- `offset?: number` (default `12`) — Vertical offset per card, in px
- `className?: string`

## Accessibility

- Reduced motion: The deck does not auto-shuffle; the first card stays on top. With motion allowed, shuffling pauses while the pointer is over the deck, while focus is inside it, and while the tab is hidden.
- Keyboard: Not interactive itself. Links or buttons inside buried cards stay in the tab order while visually covered.
- Screen readers: All cards are in the DOM in source order and are read in full regardless of which is on top; nothing is announced on shuffle.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { CardStack } from "@/components/velora/card-stack";

const quotes = [
  {
    quote:
      "Swapped three separate animation libraries for Velora and the bundle got smaller.",
    name: "Dana Whitfield",
    role: "Staff engineer, Corvine",
  },
  {
    quote:
      "The size on every docs page is the reason we shipped it without a review meeting.",
    name: "Marco Elias",
    role: "Design engineer, Halyard",
  },
  {
    quote: "Reduced-motion worked out of the box. That never happens.",
    name: "Priya Raman",
    role: "Accessibility lead, Northbeam",
  },
];

export default function CardStackDemo() {
  return (
    <CardStack
      className="h-44 max-w-xs"
      offset={10}
      items={quotes.map((q) => ({
        id: q.name,
        content: (
          <>
            <p className="text-sm leading-relaxed">&ldquo;{q.quote}&rdquo;</p>
            <p className="text-xs text-muted-foreground">{q.name}</p>
          </>
        ),
      }))}
    />
  );
}
```
