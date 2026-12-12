# 3D Marquee

A tilted 3D grid of images whose columns scroll up and down in an endless loop.

- **Type:** component
- **Category:** Carousels
- **Size:** 1.8 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/3d-marquee
- **Registry:** https://velora.colorlib.com/r/3d-marquee.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/3d-marquee.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/3d-marquee
```

## Files

- `3d-marquee.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### Marquee3D
- `images: Marquee3DImage[]` — Image URLs, or { src, alt } objects (images without alt are decorative)
- `columns?: number` (default `5`) — Number of columns on the tilted plane
- `duration?: number` (default `40`) — Seconds for one full loop of a column
- `fade?: boolean` (default `true`) — Fade the edges into the background
- `pauseOnHover?: boolean` (default `true`) — Pause scrolling while hovered
- `imageClassName?: string` — Extra classes for every image tile
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

## Accessibility

- Reduced motion: The columns stop scrolling and the grid rests as a static tilted wall. Scrolling also pauses on hover and while offscreen.
- Keyboard: Decorative; nothing to operate.
- Screen readers: Images are decorative (empty alt) unless you pass alt text, in which case each is read once; duplicated copies are aria-hidden and inert.

## CSS the registry adds to your globals.css

```json
{
 "cssVars": {
  "theme": {
   "animate-marquee-vertical": "marquee-vertical var(--duration, 40s) linear infinite"
  }
 },
 "css": {
  "@keyframes marquee-vertical": {
   "from": {
    "transform": "translateY(0)"
   },
   "to": {
    "transform": "translateY(calc(-100% - var(--gap)))"
   }
  }
 }
}
```

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { Marquee3D } from "@/components/velora/3d-marquee";

const photo = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=800&q=70&auto=format&fit=crop`;

const images = [
  "1506905925346-21bda4d32df4",
  "1441974231531-c6227db76b6e",
  "1507525428034-b723cf961d3e",
  "1493246507139-91e8fad9978e",
  "1531366936337-7c912a4589a7",
  "1470071459604-3b5ec3a7fe05",
  "1500530855697-b586d89ba3ee",
  "1518509562904-e7ef99cdcc86",
  "1469474968028-56623f02e42e",
  "1476514525535-07fb3b4ae5f1",
  "1447752875215-b2761acb3c5d",
  "1485470733090-0aae1788d5af",
].map(photo);

export default function Marquee3DDemo() {
  return <Marquee3D images={images} className="h-96 rounded-2xl" />;
}
```
