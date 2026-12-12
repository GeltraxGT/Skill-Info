# Background Boxes

An isometric grid whose cells light up in brand tints under the pointer.

- **Type:** component
- **Category:** Backgrounds
- **Size:** 1.2 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/background-boxes
- **Registry:** https://velora.colorlib.com/r/background-boxes.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/background-boxes.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/background-boxes
```

## Files

- `background-boxes.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### BackgroundBoxes
- `rows?: number` (default `32`) — Number of rows (capped at 40)
- `cols?: number` (default `32`) — Number of columns (capped at 40)
- `cellSize?: number` (default `48`) — Cell edge length in px, before the isometric tilt
- `fade?: number` (default `1400`) — How long a lit cell takes to fade back, in ms
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

## Accessibility

- Reduced motion: The grid never moves. Cells still tint on hover and fade back through a colour transition, which involves no movement, so it is kept under reduced motion.
- Keyboard: Decorative; nothing to operate.
- Screen readers: Decorative; the grid is aria-hidden and has no focusable cells, so only the content above it is announced.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { BackgroundBoxes } from "@/components/velora/background-boxes";

export default function BackgroundBoxesDemo() {
  return (
    <div className="relative flex min-h-80 w-full items-center justify-center overflow-hidden rounded-lg bg-background">
      <BackgroundBoxes className="[mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]" />
      <p className="pointer-events-none relative rounded-full border bg-background/80 px-4 py-1.5 text-sm font-medium backdrop-blur">
        Hover the grid
      </p>
    </div>
  );
}
```
