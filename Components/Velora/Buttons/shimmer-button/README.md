# Shimmer Button

CTA button with a continuous light sweep.

- **Type:** component
- **Category:** Buttons
- **Size:** 0.6 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/shimmer-button
- **Registry:** https://velora.colorlib.com/r/shimmer-button.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/shimmer-button.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/shimmer-button
```

## Files

- `shimmer-button.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### ShimmerButton
- `children: React.ReactNode`
- …and every `React.ButtonHTMLAttributes<HTMLButtonElement>` prop

## Accessibility

- Reduced motion: The sweep is off; a faint static sheen rests on the right side of the button. The hover scale still applies.
- Keyboard: Native <button>: reachable with Tab, activated with Enter or Space, and focus-visible shows a 2px outline in the ring colour.
- Screen readers: Named by its children; the shimmer overlay is aria-hidden.

## CSS the registry adds to your globals.css

```json
{
 "cssVars": {
  "theme": {
   "animate-shimmer": "shimmer 2.5s linear infinite"
  }
 },
 "css": {
  "@keyframes shimmer": {
   "from": {
    "background-position": "200% 0"
   },
   "to": {
    "background-position": "-200% 0"
   }
  }
 }
}
```

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { RocketIcon } from "lucide-react";

import { ShimmerButton } from "@/components/velora/shimmer-button";

export default function ShimmerButtonDemo() {
  return (
    <ShimmerButton>
      <RocketIcon className="size-4" />
      Get started
    </ShimmerButton>
  );
}
```
