# Floating pill navbar

Full-width navbar that shrinks into a blurred floating pill on scroll, with a CTA and mobile menu.

- **Type:** block
- **Category:** Navbars
- **Source:** https://velora.colorlib.com/blocks/navbars#navbar-floating
- **Registry:** https://velora.colorlib.com/r/navbar-floating.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/navbar-floating.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/navbar-floating
```

## Files

- `navbar-floating.tsx`

## Dependencies

- npm: `lucide-react`
- Velora components (installed alongside by the CLI; also in this library): `resizable-navbar`
- shadcn/ui primitives / helpers: `utils`, `button`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { NavbarFloating } from "@/components/blocks/navbar-floating";

export default function NavbarFloatingDemo() {
  return <NavbarFloating />;
}
```
