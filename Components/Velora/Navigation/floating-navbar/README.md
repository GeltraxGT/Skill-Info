# Floating Navbar

Hides on scroll down, returns the moment you scroll up.

- **Type:** component
- **Category:** Navigation
- **Size:** 1.2 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/floating-navbar
- **Registry:** https://velora.colorlib.com/r/floating-navbar.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/floating-navbar.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/floating-navbar
```

## Files

- `floating-navbar.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### FloatingNavbar
- `revealAfter?: number` (default `120`) — Pixels scrolled before the bar is allowed to hide
- `scrollContainer?: React.RefObject<HTMLElement | null>` — Scrollable element to watch instead of the window
- `children: React.ReactNode`
- …and every `React.HTMLAttributes<HTMLElement>` prop

## Accessibility

- Reduced motion: The bar still hides on scroll down and returns on scroll up, but it jumps instead of sliding over 300ms.
- Keyboard: Links inside stay in the tab order. Moving focus into the bar brings it back on screen, and it does not hide while focus is inside it.
- Screen readers: Renders a <header> (a banner landmark at the top level of the page) and adds no ARIA of its own.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
"use client";

import { useRef } from "react";

import { FloatingNavbar } from "@/components/velora/floating-navbar";

export default function FloatingNavbarDemo() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={scrollRef}
      className="relative h-80 w-full max-w-md overflow-y-auto rounded-xl border"
    >
      {/* In a real layout, drop `scrollContainer` and `sticky`: the bar is
          fixed to the viewport and follows the page scroll. */}
      <FloatingNavbar
        scrollContainer={scrollRef}
        revealAfter={40}
        className="sticky"
      >
        <span className="text-sm font-semibold">Velora</span>
        <nav className="flex gap-4 text-sm text-muted-foreground">
          <a href="#docs" className="hover:text-foreground">
            Docs
          </a>
          <a href="#pricing" className="hover:text-foreground">
            Pricing
          </a>
        </nav>
      </FloatingNavbar>
      <div className="space-y-3 px-6 pt-8 pb-6">
        <p className="text-sm text-muted-foreground">
          Scroll down in this box to hide the bar, then scroll up to bring it
          back.
        </p>
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="h-10 rounded-lg bg-muted" />
        ))}
      </div>
    </div>
  );
}
```
