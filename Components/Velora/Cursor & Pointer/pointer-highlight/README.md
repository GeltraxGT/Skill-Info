# Pointer Highlight

Draws an outline around a phrase on scroll, then glides a pointer icon to its corner.

- **Type:** component
- **Category:** Cursor & Pointer
- **Size:** 1.2 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/pointer-highlight
- **Registry:** https://velora.colorlib.com/r/pointer-highlight.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/pointer-highlight.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/pointer-highlight
```

## Files

- `pointer-highlight.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### PointerHighlight
- `children: React.ReactNode` — The phrase to frame
- `rectangleClassName?: string` — Classes for the drawn outline (border colour, width, radius, fill)
- `pointerClassName?: string` — Classes for the pointer icon (colour, size)
- `once?: boolean` (default `true`) — Play only the first time the phrase enters the viewport
- …and every `React.HTMLAttributes<HTMLSpanElement>` prop

## Accessibility

- Reduced motion: The outline and pointer are shown in their final place as soon as the phrase is on screen, with no drawing or glide.
- Keyboard: Decorative; nothing to operate.
- Screen readers: The text is read normally; the outline and pointer icon are aria-hidden.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { PointerHighlight } from "@/components/velora/pointer-highlight";

export default function PointerHighlightDemo() {
  return (
    <p className="max-w-lg text-center text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
      Every component ships with <PointerHighlight>reduced motion</PointerHighlight> built
      in.
    </p>
  );
}
```
