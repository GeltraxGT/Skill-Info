# Animated Tooltip

Avatar row with springy name tooltips on hover.

- **Type:** component
- **Category:** Cards & Layout
- **Size:** 1.2 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/animated-tooltip
- **Registry:** https://velora.colorlib.com/r/animated-tooltip.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/animated-tooltip.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/animated-tooltip
```

## Files

- `animated-tooltip.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### AnimatedTooltip
- `items: TooltipItem[]`
- `className?: string`

## Accessibility

- Reduced motion: The tooltip appears and disappears instantly instead of springing in, and the avatar's hover scale no longer transitions.
- Keyboard: Each avatar is focusable with Tab and shows its tooltip and a focus ring while focused; Escape hides the tooltip.
- Screen readers: Each avatar is read as its name and role from visually hidden text; the visual tooltip and initials are aria-hidden.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { AnimatedTooltip } from "@/components/velora/animated-tooltip";

export default function AnimatedTooltipDemo() {
  return (
    <AnimatedTooltip
      items={[
        { name: "Maya Chen", role: "Design engineer" },
        { name: "Tom Okafor", role: "Frontend lead" },
        { name: "Sofia Lindqvist", role: "Indie hacker" },
        { name: "Dan Romero", role: "CTO" },
      ]}
    />
  );
}
```
