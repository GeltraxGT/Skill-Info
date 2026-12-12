# Tilt Card

3D perspective tilt that tracks the cursor.

- **Type:** component
- **Category:** Cards & Layout
- **Size:** 0.7 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/tilt-card
- **Registry:** https://velora.colorlib.com/r/tilt-card.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/tilt-card.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/tilt-card
```

## Files

- `tilt-card.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### TiltCard
- `children: React.ReactNode`
- `className?: string`
- `maxTilt?: number` (default `8`) — Maximum tilt in degrees

## Accessibility

- Reduced motion: The card never tilts; it stays flat while the pointer moves over it.
- Keyboard: Decorative; nothing to operate.
- Screen readers: A transparent wrapper; only the children are read.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { CalendarIcon, UsersIcon } from "lucide-react";

import { TiltCard } from "@/components/velora/tilt-card";

export default function TiltCardDemo() {
  return (
    <TiltCard className="w-full max-w-sm">
      <article className="overflow-hidden rounded-2xl border bg-card shadow-xl shadow-black/10">
        <div className="relative h-24 bg-linear-to-br from-brand-from via-brand-via to-brand-to">
          <span className="absolute top-3 left-3 rounded-full bg-background/85 px-2.5 py-1 text-xs font-medium backdrop-blur">
            Live workshop
          </span>
        </div>
        <div className="p-5">
          <h3 className="font-semibold">Motion for product teams</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Springs, layout animation and reduced motion in two hours.
          </p>
          <div className="mt-4 flex items-center justify-between text-sm">
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <CalendarIcon aria-hidden className="size-4" />
              Thu, 14:00 UTC
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-primary">
              <UsersIcon aria-hidden className="size-4" />
              12 seats left
            </span>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
```
