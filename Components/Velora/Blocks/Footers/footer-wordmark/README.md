# Giant wordmark footer

Minimal footer that ends in an oversized outlined wordmark lighting up in brand colours under the pointer.

- **Type:** block
- **Category:** Footers
- **Source:** https://velora.colorlib.com/blocks/footers#footer-wordmark
- **Registry:** https://velora.colorlib.com/r/footer-wordmark.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/footer-wordmark.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/footer-wordmark
```

## Files

- `footer-wordmark.tsx`

## Dependencies

- npm: `lucide-react`
- Velora components (installed alongside by the CLI; also in this library): `text-hover-effect`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { FooterWordmark } from "@/components/blocks/footer-wordmark";

export default function FooterWordmarkDemo() {
  return <FooterWordmark />;
}
```
