# Newsletter footer

Footer with a newsletter sign-up row, link columns and a live “All systems normal” status badge.

- **Type:** block
- **Category:** Footers
- **Source:** https://velora.colorlib.com/blocks/footers#footer-newsletter
- **Registry:** https://velora.colorlib.com/r/footer-newsletter.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/footer-newsletter.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/footer-newsletter
```

## Files

- `footer-newsletter.tsx`

## Dependencies

- npm: `lucide-react`
- Velora components (installed alongside by the CLI; also in this library): `stateful-button`
- shadcn/ui primitives / helpers: `utils`, `input`, `label`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { FooterNewsletter } from "@/components/blocks/footer-newsletter";

export default function FooterNewsletterDemo() {
  return <FooterNewsletter />;
}
```
