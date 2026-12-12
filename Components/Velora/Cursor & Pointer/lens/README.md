# Lens

Circular magnifier that follows the pointer or arrow keys to zoom into an image.

- **Type:** component
- **Category:** Cursor & Pointer
- **Size:** 1.7 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/lens
- **Registry:** https://velora.colorlib.com/r/lens.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/lens.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/lens
```

## Files

- `lens.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### Lens
- `children: React.ReactNode` — The content to magnify, usually an `<img>` that fills the box
- `zoomFactor?: number` (default `2`) — How many times the lens magnifies
- `radius?: number` (default `80`) — Lens radius in px
- `staticPosition?: { x: number; y: number }` — Pin the lens open at this spot (percentages of width and height) and ignore the pointer — handy for touch screens and product callouts
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

## Accessibility

- Reduced motion: The lens tracks the pointer directly with no easing, and appears and hides without a fade or scale.
- Keyboard: The wrapper is a tab stop; keyboard focus shows the lens at its last position, arrow keys move it (Shift for larger steps) and Escape hides it. With staticPosition the lens stays pinned.
- Screen readers: Content is read once from the original children; the magnified copy is aria-hidden and inert, so its links and images are neither announced nor focusable.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { Lens } from "@/components/velora/lens";

export default function LensDemo() {
  return (
    <Lens className="aspect-[4/3] w-full max-w-lg shadow-lg">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img loading="lazy" decoding="async"
        src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=75&auto=format&fit=crop"
        alt="Close-up of a circuit board covered in chips and components"
        className="size-full object-cover"
      />
    </Lens>
  );
}
```
