# Macbook Scroll

A CSS-drawn laptop pins in place and opens its lid as the screenshot scales up.

- **Type:** component
- **Category:** Scroll
- **Size:** 2.0 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/macbook-scroll
- **Registry:** https://velora.colorlib.com/r/macbook-scroll.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/macbook-scroll.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/macbook-scroll
```

## Files

- `macbook-scroll.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### MacbookScroll
- `src?: string` — Screenshot shown on the screen
- `alt?: string` (default `""`) — Alt text for `src`; leave empty if the image is decorative
- `children?: React.ReactNode` — Custom screen content, used instead of `src`; `cqw` units scale with the screen
- `title?: React.ReactNode` — Heading above the laptop, rendered in an h2
- `badge?: React.ReactNode` — Small element on the lower-left of the deck, e.g. a logo
- `container?: React.RefObject<HTMLElement | null>` — Scrollable element to track instead of the window
- …and every `Omit<React.HTMLAttributes<HTMLDivElement>, "title">` prop

## Accessibility

- Reduced motion: The laptop renders open with the screenshot at full size, the section drops its extra scroll height, and nothing moves while scrolling.
- Keyboard: Decorative; nothing to operate.
- Screen readers: The title is an h2 and the screenshot uses the `alt` you pass (empty by default); the lid shell, keyboard and trackpad are aria-hidden.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
"use client";

import { useRef } from "react";

import { MacbookScroll } from "@/components/velora/macbook-scroll";

export default function MacbookScrollDemo() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    // `@container-size` makes the component's cqh heights measure this
    // box instead of the viewport. On a real page, drop it and `container`.
    <div
      ref={scrollRef}
      className="relative h-[30rem] w-full overflow-y-auto rounded-xl border @container-size"
    >
      <MacbookScroll
        container={scrollRef}
        title="Open it up. Everything is already set."
        src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&q=70&auto=format&fit=crop"
        badge={
          <span aria-hidden className="flex size-7 -rotate-12 items-center justify-center rounded-full bg-gradient-to-br from-brand-from to-brand-to text-xs font-bold text-brand-foreground shadow-md">
            V
          </span>
        }
      />
    </div>
  );
}
```
