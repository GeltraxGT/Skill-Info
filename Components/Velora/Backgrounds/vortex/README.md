# Vortex

Brand-tinted particles spiralling into the centre, leaving soft fading trails.

- **Type:** component
- **Category:** Backgrounds
- **Size:** 2.8 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/vortex
- **Registry:** https://velora.colorlib.com/r/vortex.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/vortex.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/vortex
```

## Files

- `vortex.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### Vortex
- `particles?: number` (default `520`) — Maximum particle count; capped by container area so small screens draw fewer
- `speed?: number` (default `1`) — Rotation speed multiplier
- `range?: number` (default `1`) — How far the swirl reaches towards the edges, 0–1
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

## Accessibility

- Reduced motion: No animation runs: the canvas pre-computes a short burst of motion and shows it as one frozen swirl, redrawn on resize and theme change.
- Keyboard: Decorative; nothing to operate.
- Screen readers: Decorative; the wrapper is aria-hidden, so only the content layered above is announced.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { Vortex } from "@/components/velora/vortex";

export default function VortexDemo() {
  return (
    <div className="relative flex min-h-80 w-full items-center justify-center overflow-hidden rounded-lg bg-background">
      <Vortex />
      <p className="relative text-3xl font-semibold tracking-tight">Into the vortex</p>
    </div>
  );
}
```
