# Link columns footer

Footer with logo, tagline and social links, four link columns and a copyright bar with legal links.

- **Type:** block
- **Category:** Footers
- **Source:** https://velora.colorlib.com/blocks/footers#footer-columns
- **Registry:** https://velora.colorlib.com/r/footer-columns.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/footer-columns.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/footer-columns
```

## Files

- `footer-columns.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`, `badge`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { FooterColumns } from "@/components/blocks/footer-columns";

export default function FooterColumnsDemo() {
  return <FooterColumns />;
}
```
