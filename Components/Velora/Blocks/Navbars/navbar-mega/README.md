# Mega menu navbar

Top bar with a keyboard-accessible Product mega menu, search, sign-in and a slide-over mobile menu.

- **Type:** block
- **Category:** Navbars
- **Source:** https://velora.colorlib.com/blocks/navbars#navbar-mega
- **Registry:** https://velora.colorlib.com/r/navbar-mega.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/navbar-mega.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/navbar-mega
```

## Files

- `navbar-mega.tsx`

## Dependencies

- npm: `lucide-react`
- shadcn/ui primitives / helpers: `utils`, `accordion`, `button`, `dropdown-menu`, `sheet`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { NavbarMega } from "@/components/blocks/navbar-mega";

export default function NavbarMegaDemo() {
  return <NavbarMega />;
}
```
