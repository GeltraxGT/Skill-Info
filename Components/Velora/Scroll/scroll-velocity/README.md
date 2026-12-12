# Scroll Velocity

Marquee whose speed and direction follow your scrolling.

- **Type:** component
- **Category:** Scroll
- **Size:** 1.4 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/scroll-velocity
- **Registry:** https://velora.colorlib.com/r/scroll-velocity.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/scroll-velocity.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/scroll-velocity
```

## Files

- `scroll-velocity.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### ScrollVelocity
- `children: React.ReactNode`
- `baseVelocity?: number` (default `4`) — Base speed in percent of content width per second
- `className?: string`

## Accessibility

- Reduced motion: The row stays still at its starting position and does not react to scrolling.
- Keyboard: Nothing is interactive by default. If children contain links, only the first copy is focusable, and the marquee pauses while the pointer or focus is inside it.
- Screen readers: Only the first copy of the children is exposed; the three duplicates are aria-hidden and inert.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { ScrollVelocity } from "@/components/velora/scroll-velocity";

export default function ScrollVelocityDemo() {
  return (
    <ScrollVelocity className="text-2xl font-semibold text-muted-foreground">
      Velora UI · Animations with receipts ·
    </ScrollVelocity>
  );
}
```
