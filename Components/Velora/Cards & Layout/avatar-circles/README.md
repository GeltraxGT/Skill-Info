# Avatar Circles

Stacked initials avatars with a +N badge — zero images.

- **Type:** component
- **Category:** Cards & Layout
- **Size:** 0.7 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/avatar-circles
- **Registry:** https://velora.colorlib.com/r/avatar-circles.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/avatar-circles.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/avatar-circles
```

## Files

- `avatar-circles.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### AvatarCircles
- `people: string[]` — Names rendered as initials
- `extra?: number` — "+N" badge count
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

## Accessibility

- Reduced motion: Static; no animation.
- Keyboard: Decorative; nothing to operate.
- Screen readers: Each avatar is read by its full name, with the initials hidden, and the badge is read as "and 2,400 more" (the exact extra count).

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { AvatarCircles } from "@/components/velora/avatar-circles";

export default function AvatarCirclesDemo() {
  return (
    <AvatarCircles
      people={["Maya Chen", "Tom Okafor", "Sofia Lindqvist", "Dan Romero"]}
      extra={2400}
    />
  );
}
```
