# Glowing Effect

Border glow that follows the pointer around a card's edge as it comes near.

- **Type:** component
- **Category:** Effects
- **Size:** 1.8 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/glowing-effect
- **Registry:** https://velora.colorlib.com/r/glowing-effect.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/glowing-effect.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/glowing-effect
```

## Files

- `glowing-effect.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### GlowingEffect
- `proximity?: number` (default `64`) — Distance in px outside the card at which the glow starts to fade in
- `spread?: number` (default `80`) — Length of the lit arc, in degrees of the border
- `borderWidth?: number` (default `2`) — Thickness of the glowing border in px
- `halo?: boolean` (default `true`) — Add a soft blurred halo behind the lit border
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

## Accessibility

- Reduced motion: The arc stops following the pointer; hovering the card shows a soft glow around the whole border instead.
- Keyboard: The effect is not focusable; the full border lights up while the card or anything inside it has keyboard focus.
- Screen readers: The glow layer is aria-hidden and ignores pointer events; only the card content is read.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { Sparkles } from "lucide-react";

import { GlowingEffect } from "@/components/velora/glowing-effect";

export default function GlowingEffectDemo() {
  return (
    <div className="relative w-full max-w-sm rounded-2xl border bg-card p-6 shadow-sm">
      <GlowingEffect />
      <div className="flex size-10 items-center justify-center rounded-xl border bg-background shadow-sm">
        <Sparkles className="size-5 text-brand" aria-hidden />
      </div>
      <h3 className="mt-4 font-semibold tracking-tight">Follows your pointer</h3>
      <p className="mt-1.5 text-sm text-muted-foreground">
        Bring the cursor near any edge and the border lights up where you are.
      </p>
      <a
        href="#"
        className="mt-4 inline-block rounded-sm text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        Learn more
      </a>
    </div>
  );
}
```
