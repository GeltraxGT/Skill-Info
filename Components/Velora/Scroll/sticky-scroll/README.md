# Sticky Scroll

Copy scrolls past a pinned panel that swaps per section.

- **Type:** component
- **Category:** Scroll
- **Size:** 1.3 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/sticky-scroll
- **Registry:** https://velora.colorlib.com/r/sticky-scroll.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/sticky-scroll.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/sticky-scroll
```

## Files

- `sticky-scroll.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### StickyScroll
- `items: StickyScrollItem[]`
- `container?: React.RefObject<HTMLElement | null>` — Scrollable element to track instead of the window
- `className?: string`

## Accessibility

- Reduced motion: The pinned panel swaps instantly with no crossfade or scale, and titles switch between full and 60% opacity without fading.
- Keyboard: Nothing is interactive by default. Interactive `content` in inactive panels is inert, so only the visible panel's controls take focus.
- Screen readers: Titles are h3 headings with a paragraph each; inactive panels are aria-hidden and inert, and the panel column is hidden below the lg breakpoint.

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
"use client";

import { useRef } from "react";

import { StickyScroll } from "@/components/velora/sticky-scroll";

const items = [
  {
    title: "Install",
    description: "Add a component with one CLI command. The source lands in your repo.",
    content: <span className="font-mono text-sm">npx shadcn add …</span>,
  },
  {
    title: "Customize",
    description: "Every class is yours to edit. Tokens come from your theme.",
    content: <span className="text-lg font-medium">Your tokens</span>,
  },
  {
    title: "Ship",
    description: "No runtime to configure. It is just a React component.",
    content: <span className="text-lg font-medium">Deployed</span>,
  },
];

export default function StickyScrollDemo() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    // `@container-size` makes the component's cqh heights measure this
    // box instead of the viewport. On a real page, drop it and `container`.
    <div
      ref={scrollRef}
      className="relative h-80 w-full max-w-xl overflow-y-auto rounded-xl border @container-size"
    >
      <StickyScroll items={items} container={scrollRef} className="gap-6 px-6" />
    </div>
  );
}
```
