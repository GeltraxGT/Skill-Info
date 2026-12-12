# Morphing Mega Menu

A Stripe-inspired mega menu with a single continuous morphing panel that smoothly adapts its size, position, and arrow to any trigger.

_Stripe-style morphing navigation panel with spring physics and cursor tracking_

- **Category:** Navigation
- **Source:** https://easyui.site/components/morphing-mega-menu
- **Registry:** https://easyui.site/r/morphing-mega-menu.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/MorphingMegaMenu.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-10-13
- **Badges:** Mega Menu, Morphing Panel, Spring Physics, Keyboard Nav

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/morphing-mega-menu
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/morphing-mega-menu.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `morphing-mega-menu.tsx` | `src/components/ui/MorphingMegaMenu.tsx` | `components/ui/morphing-mega-menu.tsx` | registry:ui |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Single morphing surface that smoothly animates width, height, and x-position
- Spring-tracked arrow indicator following pointer movement along the navigation triggers
- ResizeObserver-driven dimension calculation for arbitrary nested menus
- Full keyboard accessibility including ArrowDown direct content traversal and Esc dismissal
- Graceful touch outside-press dismissal and reduced motion awareness

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `MegaMenuItem[]` | `DEFAULT_MEGA_MENU_ITEMS` | Array of menu items with optional custom content panels |
| `className` | `string` | `""` | Optional CSS class overrides for root wrapper |

## Accessibility

- Uses semantic nav and button elements with aria-expanded and aria-controls attributes
- ArrowDown shortcut moves focus directly into panel action links
- Escape key closes the active panel and restores focus to the active trigger
- Inert attribute ensures inactive panels cannot receive focus or pointer events
- Respects prefers-reduced-motion with instant position updates

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { MorphingMegaMenu } from "@/components/ui/morphing-mega-menu";

export function Demo() {
  return (
    <div className="w-full py-12 flex justify-center">
      <MorphingMegaMenu />
    </div>
  );
}
```
