# Border Beam

A beam of light traveling around any border.

- **Type:** component
- **Category:** Effects
- **Size:** 0.9 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/border-beam
- **Registry:** https://velora.colorlib.com/r/border-beam.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/border-beam.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/border-beam
```

## Files

- `border-beam.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### BorderBeam
- `className?: string`
- `size?: number` (default `64`) — Size of the beam in px
- `duration?: number` (default `6`) — Seconds for one full loop
- `delay?: number` (default `0`) — Seconds of delay before starting
- `reverse?: boolean` (default `false`)
- `colorFrom?: string` (default `"var(--brand-from)"`)
- `colorTo?: string` (default `"var(--brand-to)"`)

## Accessibility

- Reduced motion: The beam is hidden entirely; only the parent's normal border remains.
- Keyboard: Decorative; nothing to operate.
- Screen readers: Decorative; aria-hidden.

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
import { BorderBeam } from "@/components/velora/border-beam";

export default function BorderBeamDemo() {
  return (
    <div className="relative flex h-40 w-full max-w-sm items-center justify-center rounded-2xl border bg-card">
      <BorderBeam size={64} duration={6} />
      <p className="text-sm text-muted-foreground">&lt;BorderBeam /&gt;</p>
    </div>
  );
}
```
