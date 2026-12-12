# Navbar Menu

Hover-driven menu whose pill and panel morph between items.

- **Type:** component
- **Category:** Navigation
- **Size:** 1.6 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/navbar-menu
- **Registry:** https://velora.colorlib.com/r/navbar-menu.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/navbar-menu.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/navbar-menu
```

## Files

- `navbar-menu.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### NavbarMenu
- `children: React.ReactNode`
- `className?: string`

#### MenuItem
- `label: string`
- `href?: string` — Renders the item as a link; ignored when the item has a panel
- `children?: React.ReactNode`
- `className?: string`

## Accessibility

- Reduced motion: The highlight pill jumps between items and the panel appears and disappears instantly, with no fade, rise or scale.
- Keyboard: Tabbing to an item with a panel opens it, and Tab continues into the panel. Escape closes it and returns focus to the item, focus leaving the menu closes it, and Enter or Space reopens it. Items with `href` are ordinary links.
- Screen readers: A <nav> of buttons and links; only items with a panel carry aria-expanded, plus aria-controls while open.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { MenuItem, NavbarMenu } from "@/components/velora/navbar-menu";

export default function NavbarMenuDemo() {
  return (
    <NavbarMenu>
      <MenuItem label="Product">
        <ul className="flex w-40 flex-col gap-1 text-sm">
          <li>
            <a href="#components" className="text-muted-foreground hover:text-foreground">
              Components
            </a>
          </li>
          <li>
            <a href="#themes" className="text-muted-foreground hover:text-foreground">
              Themes
            </a>
          </li>
        </ul>
      </MenuItem>
      <MenuItem label="Docs" href="#docs" />
      <MenuItem label="Pricing" href="#pricing" />
    </NavbarMenu>
  );
}
```
