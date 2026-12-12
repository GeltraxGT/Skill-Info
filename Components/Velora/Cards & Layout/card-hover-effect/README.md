# Card Hover Effect

Link-card grid with a highlight that glides to whichever card you hover or focus.

- **Type:** component
- **Category:** Cards & Layout
- **Size:** 1.7 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/card-hover-effect
- **Registry:** https://velora.colorlib.com/r/card-hover-effect.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/card-hover-effect.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/card-hover-effect
```

## Files

- `card-hover-effect.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### HoverCards
- `items: HoverCardItem[]` — The link cards, in order
- `columns?: 1 | 2 | 3 | 4` (default `3`) — Column count once the container is wide enough (container queries)
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

## Accessibility

- Reduced motion: The highlight appears on the hovered or focused card and disappears instantly, without gliding or fading; the arrow nudge is removed.
- Keyboard: Each card is a native link in Tab order; focusing one moves the highlight to it, and it clears when focus leaves the grid.
- Screen readers: Cards are links in a list, named by their title and description text; icons, the arrow and the highlight are aria-hidden.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { HoverCards } from "@/components/velora/card-hover-effect";

const items = [
  {
    title: "Quickstart",
    description: "Install the CLI and add your first component in under a minute.",
    href: "#quickstart",
  },
  {
    title: "Theming",
    description: "Re-skin every component by changing seven CSS variables.",
    href: "#theming",
  },
  {
    title: "Accessibility",
    description: "Keyboard support, reduced motion and screen reader notes for each part.",
    href: "#accessibility",
  },
  {
    title: "Registry",
    description: "Pull components straight into your codebase with the shadcn CLI.",
    href: "#registry",
  },
  {
    title: "Examples",
    description: "Copy-paste sections built from the library, ready to adapt.",
    href: "#examples",
  },
  {
    title: "Changelog",
    description: "Every release, what changed, and how to upgrade safely.",
    href: "#changelog",
  },
];

export default function HoverCardsDemo() {
  return <HoverCards items={items} className="max-w-4xl" />;
}
```
