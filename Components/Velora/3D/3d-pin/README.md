# 3D Pin

Card that tilts back as a glowing pin rises with a label chip and rippling rings.

- **Type:** component
- **Category:** 3D
- **Size:** 1.9 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/3d-pin
- **Registry:** https://velora.colorlib.com/r/3d-pin.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/3d-pin.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/3d-pin
```

## Files

- `3d-pin.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### Pin3D
- `title: string` — Label shown in the chip at the top of the pin
- `href?: string` — Makes the whole card a link; without it the root is a plain div
- `cardClassName?: string` — Classes for the card surface that holds the children
- `children: React.ReactNode` — Card content, drawn on the tilting surface
- …and every `Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "title">` prop

## Accessibility

- Reduced motion: The card never tilts and the pin does not rise; on hover or focus the pin, chip and three static rings simply appear over the flat card.
- Keyboard: With href the whole card is one link; without it the root is a plain div and the effect shows while a link or button inside it has keyboard focus. The focused card gets a visible ring.
- Screen readers: The chip's title is real text read with the card content (it forms part of the link name when href is set); the beam, dot and rings are aria-hidden.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { Pin3D } from "@/components/velora/3d-pin";

export default function Pin3DDemo() {
  return (
    <Pin3D
      title="velora.colorlib.com"
      href="https://velora.colorlib.com"
      className="mt-6 w-72"
    >
      <div className="relative flex h-44 flex-col justify-between overflow-hidden rounded-xl bg-linear-to-br from-brand-from/20 via-brand-via/5 to-brand-to/25 p-4">
        <div className="absolute -top-10 -right-10 size-36 rounded-full bg-brand/30 blur-2xl" />
        <span className="relative text-xs font-medium tracking-wider text-muted-foreground uppercase">
          Velora UI
        </span>
        <div className="relative">
          <h3 className="text-lg font-semibold tracking-tight">
            Components that move
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Copy, paste and ship animated interfaces.
          </p>
        </div>
      </div>
    </Pin3D>
  );
}
```
