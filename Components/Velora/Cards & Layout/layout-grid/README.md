# Layout Grid

Bento grid of image tiles that expand in place to reveal rich content.

- **Type:** component
- **Category:** Cards & Layout
- **Size:** 2.3 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/layout-grid
- **Registry:** https://velora.colorlib.com/r/layout-grid.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/layout-grid.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/layout-grid
```

## Files

- `layout-grid.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### LayoutGrid
- `items: LayoutGridItem[]` — Tiles, in reading order
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

## Accessibility

- Reduced motion: Tiles open and close instantly, with no shared-layout morph or dimming fade.
- Keyboard: Each tile is a button; opening one moves focus to the expanded panel. Escape, the Close button or a click outside collapses it, and focus returns to the tile unless the click moved it elsewhere.
- Screen readers: Tiles are buttons named by their title with aria-expanded; the expanded panel is a labelled region and the dimmed tiles behind it are inert.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { LayoutGrid } from "@/components/velora/layout-grid";

const photo = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=1200&q=70&auto=format&fit=crop`;

const items = [
  {
    title: "Glasshaus",
    subtitle: "Office · Rotterdam",
    src: photo("1497366811353-6870744d04b2"),
    className: "md:col-span-2",
    content: (
      <p>
        A converted print works with a glazed sawtooth roof. Daylight reaches
        every desk, so the lights stay off until late afternoon.
      </p>
    ),
  },
  {
    title: "Harbor House",
    subtitle: "Residence · Maine",
    src: photo("1493809842364-78817add7ffb"),
    content: (
      <p>
        Cedar shingles, a deep porch and one long room facing the water. Built
        to weather salt air for the next hundred years.
      </p>
    ),
  },
  {
    title: "Atelier",
    subtitle: "Studio · Lisbon",
    src: photo("1524758631624-e2822e304c36"),
    content: (
      <p>
        A furniture maker&apos;s studio with a gallery wall that doubles as
        storage: every chair on display is also for sale.
      </p>
    ),
  },
  {
    title: "Meridian Tower",
    subtitle: "Commercial · Chicago",
    src: photo("1486406146926-c627a92ad1ab"),
    className: "md:col-span-2",
    content: (
      <p>
        Forty floors of offset glass bands that shade the floor below, cutting
        cooling loads by a third without a single external louvre.
      </p>
    ),
  },
];

export default function LayoutGridDemo() {
  return <LayoutGrid items={items} className="max-w-3xl" />;
}
```
