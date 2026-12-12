# Expandable Card

Expands into a centred panel with shared-layout transitions.

- **Type:** component
- **Category:** Cards & Layout
- **Size:** 1.9 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/expandable-card
- **Registry:** https://velora.colorlib.com/r/expandable-card.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/expandable-card.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/expandable-card
```

## Files

- `expandable-card.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### ExpandableCard
- `title: string`
- `subtitle?: string`
- `children: React.ReactNode` — Shown only once the card is expanded
- `media?: React.ReactNode` — Rendered in both the collapsed card and the expanded panel
- `className?: string`

## Accessibility

- Reduced motion: The card snaps straight into the centred panel with no shared-layout spring; the backdrop keeps a short opacity fade.
- Keyboard: The card is a button that opens a modal dialog with Enter or Space. Focus moves into the dialog, Tab and Shift+Tab stay inside it, Escape or Close dismisses it, and focus returns to the card.
- Screen readers: The card is announced as a button with aria-haspopup="dialog" and aria-expanded; the panel is a role="dialog" with aria-modal, named by its heading.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { ExpandableCard } from "@/components/velora/expandable-card";

export default function ExpandableCardDemo() {
  return (
    <ExpandableCard
      title="Animations with receipts"
      subtitle="Click to expand"
      media={
        <div className="h-24 w-full bg-gradient-to-br from-brand-from/30 to-brand-to/30" />
      }
    >
      Every component publishes its gzipped size and dependency count.
    </ExpandableCard>
  );
}
```
