# Wavy Background

Blurred, translucent ribbons of brand colour flowing sideways on a canvas.

- **Type:** component
- **Category:** Backgrounds
- **Size:** 2.8 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/wavy-background
- **Registry:** https://velora.colorlib.com/r/wavy-background.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/wavy-background.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/wavy-background
```

## Files

- `wavy-background.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### WavyBackground
- `waves?: number` (default `5`) — Number of layered waves
- `speed?: "slow" | "fast"` (default `"slow"`) — How quickly the waves drift
- `blur?: number` (default `16`) — Blur radius in px applied to the wave layer
- `colors?: string[]` (default `["--brand-from", "--brand-via", "--brand-to"]`) — Any CSS colours or custom property names (e.g. "--brand-from"); cycled across the waves
- `opacity?: number` (default `0.5`) — Opacity of each wave, 0–1
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

## Accessibility

- Reduced motion: The waves do not move: the canvas paints one still frame of the ribbons and repaints it on resize and theme change.
- Keyboard: Decorative; nothing to operate.
- Screen readers: Decorative; the wrapper is aria-hidden, so only the content layered above is announced.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { WavyBackground } from "@/components/velora/wavy-background";

export default function WavyBackgroundDemo() {
  return (
    <div className="relative flex min-h-80 w-full items-center justify-center overflow-hidden rounded-lg bg-background">
      <WavyBackground />
      <p className="relative text-3xl font-semibold tracking-tight">Make some waves</p>
    </div>
  );
}
```
