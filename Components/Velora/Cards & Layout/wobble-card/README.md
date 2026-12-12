# Wobble Card

Colored card that drifts toward the pointer, with parallax content and grain.

- **Type:** component
- **Category:** Cards & Layout
- **Size:** 1.4 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/wobble-card
- **Registry:** https://velora.colorlib.com/r/wobble-card.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/wobble-card.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/wobble-card
```

## Files

- `wobble-card.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### WobbleCard
- `strength?: number` (default `10`) — Furthest the card shifts toward the pointer, in px
- `depth?: number` (default `0.6`) — How much further the content moves than the card (parallax), as a multiple
- `grain?: boolean` (default `true`) — Show the film-grain texture
- `contentClassName?: string` — Classes for the inner content wrapper (padding lives here)
- …and every `Omit<React.HTMLAttributes<HTMLDivElement>, "onAnimationStart" | "onDrag" | "onDragStart" | "onDragEnd">` prop

## Accessibility

- Reduced motion: The card and its content stay put when the pointer moves over them, and the focus lift is replaced by a stronger shadow alone.
- Keyboard: The card itself is not focusable; when a link or button inside it has keyboard focus the card lifts slightly and its shadow deepens.
- Screen readers: Only the children are read; the grain overlay is aria-hidden.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { WobbleCard } from "@/components/velora/wobble-card";

export default function WobbleCardDemo() {
  return (
    <WobbleCard className="w-full max-w-xl" contentClassName="min-h-56">
      <p className="text-sm font-medium opacity-80">Launch week</p>
      <h3 className="mt-2 max-w-xs text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
        Ship previews for every pull request
      </h3>
      <p className="mt-3 max-w-60 text-sm opacity-80">
        Each branch gets its own URL, so reviewers click instead of cloning.
      </p>
      <div
        aria-hidden
        className="absolute -right-8 -bottom-10 hidden w-56 -rotate-6 rounded-xl border border-white/25 bg-white/10 p-3 shadow-2xl sm:block"
      >
        <div className="flex gap-1">
          <span className="size-2 rounded-full bg-white/50" />
          <span className="size-2 rounded-full bg-white/30" />
          <span className="size-2 rounded-full bg-white/30" />
        </div>
        <div className="mt-3 h-2 w-3/4 rounded-full bg-white/40" />
        <div className="mt-2 h-2 w-1/2 rounded-full bg-white/25" />
        <div className="mt-4 h-16 rounded-lg bg-white/15" />
      </div>
    </WobbleCard>
  );
}
```
