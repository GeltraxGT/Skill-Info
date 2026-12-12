# Hero Parallax

Hero copy over three card rows that slide apart as a tilted block flattens.

- **Type:** component
- **Category:** Scroll
- **Size:** 2.1 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/hero-parallax
- **Registry:** https://velora.colorlib.com/r/hero-parallax.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/hero-parallax.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/hero-parallax
```

## Files

- `hero-parallax.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### HeroParallax
- `products: HeroParallaxProduct[]` — Cards, split evenly across three rows
- `children?: React.ReactNode` — Hero copy shown above the rows
- `drift?: number` (default `480`) — How far each row slides sideways over the scroll, in px
- `cardClassName?: string` — Extra classes for every card, e.g. to resize them
- `container?: React.RefObject<HTMLElement | null>` — Scrollable element to track instead of the window
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

## Accessibility

- Reduced motion: The block renders flat with no tilt, slide or fade, and the rows wrap so every card is visible without scrolling sideways.
- Keyboard: Cards with an href are links in the Tab order with a visible focus ring; a focused card that has drifted past the edge slides its row back into view.
- Screen readers: Cards are announced as three lists; each card's accessible name is its visible title, and the image uses empty alt text.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
"use client";

import { useRef } from "react";

import { HeroParallax } from "@/components/velora/hero-parallax";

const photo = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=800&q=70&auto=format&fit=crop`;

const products = [
  { title: "Ledger Analytics", image: photo("1460925895917-afdab827c52f"), href: "#ledger" },
  { title: "Pulse Dashboard", image: photo("1551288049-bebda4e38f71"), href: "#pulse" },
  { title: "Wander Mobile", image: photo("1545235617-9465d2a55698"), href: "#wander" },
  { title: "Flowboard", image: photo("1531403009284-440f080d1e12"), href: "#flowboard" },
  { title: "Hue Design System", image: photo("1561070791-2526d30994b5"), href: "#hue" },
  { title: "Aurora Brand Kit", image: photo("1618005182384-a83a8bd57fbe"), href: "#aurora" },
  { title: "Helix Identity", image: photo("1618172193622-ae2d025f4032"), href: "#helix" },
  { title: "Sketchpad Pro", image: photo("1558655146-9f40138edfeb"), href: "#sketchpad" },
  { title: "Northwind Docs", image: photo("1517694712202-14dd9538aa97"), href: "#northwind" },
  { title: "Tidal Campaign", image: photo("1604871000636-074fa5117945"), href: "#tidal" },
  { title: "Reactor CLI", image: photo("1633356122544-f134324a6cee"), href: "#reactor" },
  { title: "Studio Desk", image: photo("1498050108023-c5249f4df085"), href: "#studio" },
  { title: "Arcade Rewind", image: photo("1550745165-9bc0b252726f"), href: "#arcade" },
  { title: "Prism Labs", image: photo("1523961131990-5ea7c61b2107"), href: "#prism" },
  { title: "Glow Wallpapers", image: photo("1579546929518-9e396f3cc809"), href: "#glow" },
];

export default function HeroParallaxDemo() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    // `@container-size` makes the component's cqh heights measure this
    // box instead of the viewport. On a real page, drop it and `container`.
    <div
      ref={scrollRef}
      className="relative h-[28rem] w-full overflow-y-auto rounded-xl border @container-size"
    >
      <HeroParallax products={products} container={scrollRef}>
        <p className="text-sm font-medium text-muted-foreground">
          Product studio
        </p>
        <h2 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          We design and ship{" "}
          <span className="bg-gradient-to-r from-brand-from via-brand-via to-brand-to bg-clip-text text-transparent">
            software people love
          </span>
        </h2>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Fifteen launches this year, from analytics suites to brand systems.
          Scroll to browse the work.
        </p>
      </HeroParallax>
    </div>
  );
}
```
