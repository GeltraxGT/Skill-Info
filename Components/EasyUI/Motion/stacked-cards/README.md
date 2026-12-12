# Stacked Cards

A responsive, scroll-driven stacking cards component built with Tailwind CSS and Framer Motion. Cards start aligned in a column and stack gracefully on scroll without hijacking page scrolling.

_Scroll-driven sticky stacking cards_

- **Category:** Motion
- **Source:** https://easyui.site/components/stacked-cards
- **Registry:** https://easyui.site/r/stacked-cards.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/StackedCards.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-12T11:29:47.829Z
- **Badges:** Motion, Tailwind, Scroll-Driven, Sticky

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/stacked-cards
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/stacked-cards.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `stacked-cards.tsx` | `src/components/ui/StackedCards.tsx` | `components/ui/stacked-cards.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Naturally aligned column layout in the initial view
- Scroll-driven sticky stacking where cards stack one above another on scroll
- Non-blocking native window scrolling — continues to subsequent sections seamlessly
- Responsive two-column grid on desktop, single-column on mobile
- Dark and light mode compatible with high-contrast typography and borders
- Hardware accelerated motion transitions with subtle depth shadow
- Respects prefers-reduced-motion preferences

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `cards` | `StackedCard[]` | `defaultCards` | Array of card objects with title, description, image, and optional CTA link |
| `title` | `string` | `undefined` | Optional section heading title |
| `subtitle` | `string` | `undefined` | Optional section description subtitle |
| `className` | `string` | `undefined` | Optional custom Tailwind styling for the outer wrapper |

## Accessibility

- Respects prefers-reduced-motion media query
- Uses semantic section and article elements
- Preserves standard keyboard navigation and browser focus management

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { StackedCards } from "@/components/ui/StackedCards";

export function Demo() {
  return (
    <StackedCards
      cards={[
        {
          id: 1,
          title: "Annual letter 2025",
          description: "Explore the latest trends, insights, and stories.",
          image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2",
          ctaLabel: "Read story",
        },
      ]}
    />
  );
}
```
