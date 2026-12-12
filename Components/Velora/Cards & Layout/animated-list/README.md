# Animated List

Looping feed that springs each item in, newest on top.

- **Type:** component
- **Category:** Cards & Layout
- **Size:** 1.1 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/animated-list
- **Registry:** https://velora.colorlib.com/r/animated-list.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/animated-list.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/animated-list
```

## Files

- `animated-list.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### AnimatedList
- `children: React.ReactNode`
- `className?: string`
- `delay?: number` (default `2000`) — ms between items appearing

## Accessibility

- Reduced motion: The loop stops and all items are shown at once, newest on top, with no spring, scale or layout animation.
- Keyboard: Decorative; nothing to operate.
- Screen readers: Without reduced motion items are added on a timer, so a screen reader finds only the items revealed so far; the loop pauses while the list is hovered or has focus.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { ZapIcon } from "lucide-react";

import { AnimatedList } from "@/components/velora/animated-list";

export default function AnimatedListDemo() {
  return (
    <div className="h-56 w-full max-w-sm overflow-hidden [mask-image:linear-gradient(to_bottom,black_60%,transparent)]">
      <AnimatedList delay={1500}>
        {[
          "Deploy succeeded",
          "New signup",
          "Payment received",
          "New review",
        ].map((title) => (
          <div
            key={title}
            className="flex items-center gap-3 rounded-xl border bg-card p-3 text-sm shadow-sm"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
              <ZapIcon className="size-4" />
            </span>
            {title}
          </div>
        ))}
      </AnimatedList>
    </div>
  );
}
```
