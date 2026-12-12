# Shooting Stars

A twinkling star field with brand-tinted streaks shooting across at random.

- **Type:** component
- **Category:** Backgrounds
- **Size:** 3.0 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/shooting-stars
- **Registry:** https://velora.colorlib.com/r/shooting-stars.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/shooting-stars.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/shooting-stars
```

## Files

- `shooting-stars.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### StarsBackground
- `density?: number` (default `5`) — Stars per 10,000 px²
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

#### ShootingStars
- `delay?: number` (default `2400`) — Average pause between streaks in ms; each pause varies ±60%
- `speed?: number` (default `900`) — Travel speed in px per second; each streak varies ±30%
- `angle?: number` (default `25`) — Direction in degrees below horizontal; each streak varies ±12°
- `length?: number` (default `150`) — Trail length in px
- `color?: string` (default `"--brand-to"`) — Any CSS colour or custom property name
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

## Accessibility

- Reduced motion: Stars stop twinkling and no streaks launch; one streak is painted frozen mid-flight. Both canvases repaint that still frame on resize and theme change.
- Keyboard: Decorative; nothing to operate.
- Screen readers: Decorative; both layers are aria-hidden, so only the content above them is announced.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { ShootingStars, StarsBackground } from "@/components/velora/shooting-stars";

export default function ShootingStarsDemo() {
  return (
    <div className="relative flex min-h-80 w-full items-center justify-center overflow-hidden rounded-lg bg-gradient-to-b from-background to-brand-from/10">
      <StarsBackground className="text-brand-from dark:text-white" />
      <ShootingStars />
      <p className="relative text-3xl font-semibold tracking-tight">Make a wish</p>
    </div>
  );
}
```
