# Draggable Card

Scattered photo cards you can fling around with inertia, tilt and bounds.

- **Type:** component
- **Category:** Cards & Layout
- **Size:** 2.4 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/draggable-card
- **Registry:** https://velora.colorlib.com/r/draggable-card.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/draggable-card.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/draggable-card
```

## Files

- `draggable-card.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### DraggableCardContainer
- `children: React.ReactNode` — `DraggableCard` elements
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

#### DraggableCard
- `label?: string` — Accessible name for the card, e.g. its caption
- `rotate?: number` — Resting tilt in degrees (defaults to a seeded ±7° per card)
- …and every `Omit<React.HTMLAttributes<HTMLDivElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart">` prop

## Accessibility

- Reduced motion: Cards still drag, but stop where they are released: no momentum, overshoot, lift or tilt.
- Keyboard: Each card is focusable; arrow keys nudge it 12px (48px with Shift) without leaving the board, and Enter or Space brings it to the front.
- Screen readers: Each card is a focusable group (aria-roledescription "draggable card") named by its label and described by a hidden hint listing the keyboard controls.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { DraggableCard, DraggableCardContainer } from "@/components/velora/draggable-card";

const photo = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=600&q=70&auto=format&fit=crop`;

const cards = [
  { title: "Moraine Lake", src: photo("1493246507139-91e8fad9978e") },
  { title: "Above the clouds", src: photo("1506905925346-21bda4d32df4") },
  { title: "Northern lights", src: photo("1531366936337-7c912a4589a7") },
  { title: "Red rock road", src: photo("1500530855697-b586d89ba3ee") },
  { title: "Forest light", src: photo("1441974231531-c6227db76b6e") },
];

export default function DraggableCardDemo() {
  return (
    <DraggableCardContainer className="h-[26rem]">
      {cards.map((card) => (
        <DraggableCard key={card.title} label={card.title} className="w-40 sm:w-48">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img loading="lazy" decoding="async"
            src={card.src}
            alt=""
            draggable={false}
            className="pointer-events-none aspect-square w-full rounded-md object-cover"
          />
          <p className="mt-3 text-center text-sm font-medium">{card.title}</p>
        </DraggableCard>
      ))}
    </DraggableCardContainer>
  );
}
```
