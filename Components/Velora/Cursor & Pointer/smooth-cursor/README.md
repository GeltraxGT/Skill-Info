# Smooth Cursor

Dot-and-ring custom cursor; the ring trails on a spring and grows over links and buttons.

- **Type:** component
- **Category:** Cursor & Pointer
- **Size:** 1.9 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/smooth-cursor
- **Registry:** https://velora.colorlib.com/r/smooth-cursor.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/smooth-cursor.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/smooth-cursor
```

## Files

- `smooth-cursor.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### SmoothCursor
- `container?: React.RefObject<HTMLElement | null>` — Limit the cursor to this element; defaults to the whole document
- `hideNativeCursor?: boolean` (default `true`) — Hide the system cursor while the custom one is showing
- `interactiveSelector?: string` (default `"a, button, [role=button], input, select, textarea, label, summary"`) — CSS selector for elements that make the ring grow
- `dotClassName?: string` — Classes for the dot
- `ringClassName?: string` — Classes for the trailing ring

## Accessibility

- Reduced motion: The ring snaps to the dot instead of trailing, and grows or shrinks without easing.
- Keyboard: Decorative; nothing to operate.
- Screen readers: The dot and ring are aria-hidden and never take pointer events; nothing is announced.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
"use client";

import { useRef } from "react";

import { SmoothCursor } from "@/components/velora/smooth-cursor";

export default function SmoothCursorDemo() {
  // Scoped to this box for the demo. In an app, render <SmoothCursor />
  // once in your root layout without a container.
  const area = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={area}
      className="grid h-72 w-full place-items-center rounded-2xl border bg-card bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-size-[32px_32px]"
    >
      <SmoothCursor container={area} />
      <div className="space-y-3 rounded-xl border bg-background/90 px-6 py-5 text-center shadow-sm backdrop-blur">
        <p className="text-sm font-medium">Move your mouse around this box</p>
        <p className="text-sm text-muted-foreground">
          The ring trails behind the dot and grows over{" "}
          <a href="#" className="font-medium text-primary underline underline-offset-4">
            links
          </a>{" "}
          and buttons.
        </p>
      </div>
    </div>
  );
}
```
