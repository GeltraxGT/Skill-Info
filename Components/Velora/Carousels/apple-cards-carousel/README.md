# Apple Cards Carousel

Snap-scrolling row of tall image cards that morph into a full modal story.

- **Type:** component
- **Category:** Carousels
- **Size:** 3.1 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/apple-cards-carousel
- **Registry:** https://velora.colorlib.com/r/apple-cards-carousel.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/apple-cards-carousel.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/apple-cards-carousel
```

## Files

- `apple-cards-carousel.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### CardsCarousel
- `children: React.ReactNode` — `CarouselCard` elements
- `label?: string` (default `"Carousel"`) — Accessible name for the scrollable region
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

#### CarouselCard
- `src: string` — Cover image URL
- `category: string` — Small label above the title
- `title: string` — Card title and dialog heading
- `children: React.ReactNode` — Rich content shown once the card is opened
- `className?: string` — Extra classes for the card

## Accessibility

- Reduced motion: Cards open and close instantly with no shared-element morph or backdrop fade, and the previous/next buttons jump instead of smooth-scrolling.
- Keyboard: The row is a focusable region that arrow keys scroll; each card is a button that opens a modal dialog. Focus moves into the dialog, Tab and Shift+Tab stay inside it, Escape or Close dismisses it, and focus returns to the card. Previous/next buttons are disabled at either end.
- Screen readers: The row is a labelled region containing a list of buttons named by category and title (aria-haspopup="dialog", aria-expanded); the dialog is aria-modal and named by its heading, and card images are decorative.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { CardsCarousel, CarouselCard } from "@/components/velora/apple-cards-carousel";

const photo = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=800&q=70&auto=format&fit=crop`;

const stories = [
  { category: "Photo essay", title: "A week above the clouds", src: photo("1506905925346-21bda4d32df4") },
  { category: "Lakes", title: "Rowing out before sunrise", src: photo("1476514525535-07fb3b4ae5f1") },
  { category: "Night skies", title: "Chasing the northern lights", src: photo("1531366936337-7c912a4589a7") },
  { category: "Road trip", title: "Four hundred miles of red rock", src: photo("1500530855697-b586d89ba3ee") },
  { category: "Islands", title: "Where the lagoon turns turquoise", src: photo("1518509562904-e7ef99cdcc86") },
  { category: "Coastline", title: "Golden hour on an empty beach", src: photo("1507525428034-b723cf961d3e") },
];

export default function CardsCarouselDemo() {
  return (
    <CardsCarousel label="Field notes">
      {stories.map((story) => (
        <CarouselCard key={story.title} {...story}>
          <p>
            <strong className="font-medium text-foreground">{story.title}.</strong>{" "}
            We packed light, left the itinerary loose and let the weather decide
            where to go next. These are the moments that made the trip.
          </p>
          <p>
            Every photo was shot handheld on a single prime lens, then edited
            only for exposure — what you see is what we saw.
          </p>
        </CarouselCard>
      ))}
    </CardsCarousel>
  );
}
```
