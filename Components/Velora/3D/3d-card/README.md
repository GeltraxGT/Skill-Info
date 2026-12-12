# 3D Card

Perspective card that turns toward the pointer while its layers lift to different depths.

- **Type:** component
- **Category:** 3D
- **Size:** 1.6 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/3d-card
- **Registry:** https://velora.colorlib.com/r/3d-card.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/3d-card.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/3d-card
```

## Files

- `3d-card.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### Card3D
- `maxTilt?: number` (default `10`) — Maximum rotation toward the pointer, in degrees
- `perspective?: number` (default `1000`) — CSS perspective distance in px (smaller = stronger 3D)
- `cardClassName?: string` — Classes for the rotating surface (avoid overflow-hidden: it flattens the layers)
- `children: React.ReactNode` — Card content; wrap layers that should lift in Card3DItem
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

#### Card3DItem
- `depth?: number` (default `40`) — How far the item lifts toward the viewer, in px (translateZ)
- `rotateX?: number` (default `0`) — Extra rotation around the X axis at full lift, in degrees
- `rotateY?: number` (default `0`) — Extra rotation around the Y axis at full lift, in degrees
- `rotateZ?: number` (default `0`) — Extra rotation around the Z axis at full lift, in degrees
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

## Accessibility

- Reduced motion: The card stays flat and its layers stay on the surface; pointer movement and focus change nothing.
- Keyboard: The card is not focusable itself; when a link or button inside it gets keyboard focus, the layers rise to 40% of their depth without tilting.
- Screen readers: A transparent wrapper; the children are read in source order.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { Card3D, Card3DItem } from "@/components/velora/3d-card";

export default function Card3DDemo() {
  return (
    <Card3D
      className="w-full max-w-sm"
      cardClassName="rounded-2xl border bg-card p-6 shadow-sm"
    >
      <Card3DItem depth={50} className="text-xl font-semibold tracking-tight">
        Depth on demand
      </Card3DItem>
      <Card3DItem depth={35} className="mt-2 text-sm text-muted-foreground">
        Every layer floats at its own height as the card turns toward you.
      </Card3DItem>
      <Card3DItem depth={90} className="relative mt-5">
        <div className="relative h-36 overflow-hidden rounded-xl bg-linear-to-br from-brand-from via-brand-via to-brand-to shadow-lg shadow-brand/25">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.12)_1px,transparent_1px)] bg-size-[20px_20px]" />
          <div className="absolute -bottom-8 -left-6 size-32 rounded-full bg-white/25 blur-2xl" />
        </div>
        <Card3DItem
          depth={40}
          className="absolute right-4 bottom-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-zinc-900 shadow-lg"
        >
          +130px
        </Card3DItem>
      </Card3DItem>
      <div className="mt-5 flex items-center justify-between">
        <Card3DItem depth={25} className="text-xs text-muted-foreground">
          Hover or tab in
        </Card3DItem>
        <Card3DItem depth={60}>
          <button
            type="button"
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
          >
            Try it
          </button>
        </Card3DItem>
      </div>
    </Card3D>
  );
}
```
