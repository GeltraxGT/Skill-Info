# Background Beams

Light beams flowing along curved paths behind content.

- **Type:** component
- **Category:** Backgrounds
- **Size:** 1.1 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/background-beams
- **Registry:** https://velora.colorlib.com/r/background-beams.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/background-beams.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/background-beams
```

## Files

- `background-beams.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### BackgroundBeams
- `className?: string`
- `count?: number` (default `7`) — Number of beams

## Accessibility

- Reduced motion: Only the faint static base curves render; the coloured beams and their gradient animations are not mounted.
- Keyboard: Decorative; nothing to operate.
- Screen readers: Decorative; the wrapper is aria-hidden.

## CSS the registry adds to your globals.css

```json
{
 "cssVars": {
  "theme": {
   "color-brand": "var(--brand)",
   "color-brand-from": "var(--brand-from)",
   "color-brand-via": "var(--brand-via)",
   "color-brand-to": "var(--brand-to)"
  },
  "light": {
   "brand": "oklch(0.546 0.245 263)",
   "brand-from": "oklch(0.546 0.245 263)",
   "brand-via": "oklch(0.623 0.214 260)",
   "brand-to": "oklch(0.685 0.169 237)"
  },
  "dark": {
   "brand": "oklch(0.623 0.214 260)",
   "brand-from": "oklch(0.623 0.214 260)",
   "brand-via": "oklch(0.707 0.165 255)",
   "brand-to": "oklch(0.746 0.16 233)"
  }
 }
}
```

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { BackgroundBeams } from "@/components/velora/background-beams";

export default function BackgroundBeamsDemo() {
  return (
    <div className="relative flex min-h-80 w-full items-center justify-center overflow-hidden rounded-xl border bg-linear-to-b from-background to-brand-from/10">
      <BackgroundBeams count={10} />
      <div className="relative px-6 text-center">
        <p className="text-sm font-medium text-primary">Now in public beta</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-balance">
          Deploy on every push
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-muted-foreground text-balance">
          Preview links for each branch, ready before the review starts.
        </p>
      </div>
    </div>
  );
}
```
