# Resizable Navbar

Full-width navbar that shrinks into a floating, blurred pill once you scroll.

- **Type:** component
- **Category:** Navigation
- **Size:** 2.6 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/resizable-navbar
- **Registry:** https://velora.colorlib.com/r/resizable-navbar.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/resizable-navbar.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/resizable-navbar
```

## Files

- `resizable-navbar.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### ResizableNavbar
- `items: NavItem[]` — Links shown in the bar (and in the mobile menu)
- `logo?: React.ReactNode` — Brand mark or logo link on the left
- `cta?: React.ReactNode` — Call to action on the right (e.g. a sign-up link)
- `threshold?: number` (default `80`) — Pixels scrolled before the bar shrinks into a floating pill
- `compactWidth?: number` (default `760`) — Maximum width of the floating pill, in px
- `maxWidth?: number` (default `1152`) — Maximum width of the full bar, in px
- `activeHref?: string` — href of the current page; that link gets aria-current="page"
- `label?: string` (default `"Main"`) — Accessible name of the navigation landmark
- `container?: React.RefObject<HTMLElement | null>` — Scrollable element to watch instead of the window
- …and every `React.HTMLAttributes<HTMLElement>` prop

## Accessibility

- Reduced motion: The bar still narrows into the pill past the threshold, but it snaps to size instead of springing; the link highlight jumps rather than glides and the mobile menu appears without sliding.
- Keyboard: Links are native anchors and the highlight follows keyboard focus. In the narrow layout a Menu button toggles the link list; Escape closes it and returns focus to the button, and choosing a link or clicking outside closes it too.
- Screen readers: A header containing a nav landmark (label prop) with aria-current on the active link; the menu button reports aria-expanded and aria-controls, and the highlight is aria-hidden.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
"use client";

import { useRef } from "react";

import { ResizableNavbar } from "@/components/velora/resizable-navbar";

const items = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Docs", href: "#docs" },
  { label: "Blog", href: "#blog" },
];

export default function ResizableNavbarDemo() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={scrollRef}
      className="relative h-96 w-full overflow-y-auto rounded-xl border bg-background"
    >
      {/* In a real layout, drop `container`: the bar sticks to the top of
          the page and watches the window scroll. */}
      <ResizableNavbar
        container={scrollRef}
        threshold={24}
        compactWidth={600}
        items={items}
        activeHref="#features"
        logo={
          <a href="#top" className="flex items-center gap-2 font-semibold">
            <span className="size-6 rounded-md bg-linear-to-br from-brand-from via-brand-via to-brand-to" />
            Northwind
          </a>
        }
        cta={
          <a
            href="#start"
            className="inline-flex h-9 items-center rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground"
          >
            Get started
          </a>
        }
      />
      <div className="space-y-3 px-6 pt-10 pb-6">
        <p className="text-center text-sm text-muted-foreground">
          Scroll inside this box — the bar shrinks into a floating pill.
        </p>
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="mx-auto h-16 max-w-2xl rounded-xl bg-muted" />
        ))}
      </div>
    </div>
  );
}
```
