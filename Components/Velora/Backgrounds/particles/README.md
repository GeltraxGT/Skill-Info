# Particles

Drifting, twinkling particle field on a lightweight canvas.

- **Type:** component
- **Category:** Backgrounds
- **Size:** 1.4 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/particles
- **Registry:** https://velora.colorlib.com/r/particles.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/particles.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/particles
```

## Files

- `particles.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### Particles
- `className?: string`
- `quantity?: number` (default `60`)
- `color?: string` — "r, g, b" string. Defaults to the inherited text color, so it adapts to the theme.

## Accessibility

- Reduced motion: The drift and twinkle loop does not run; the canvas draws one still frame of dots and redraws it on resize and theme change.
- Keyboard: Decorative; nothing to operate.
- Screen readers: Decorative; the canvas is aria-hidden.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { Particles } from "@/components/velora/particles";

export default function ParticlesDemo() {
  return (
    <div className="relative flex h-full min-h-64 w-full items-center justify-center overflow-hidden rounded-lg bg-neutral-950 text-white">
      <Particles quantity={80} />
      <p className="relative text-xl font-semibold">Particles</p>
    </div>
  );
}
```
