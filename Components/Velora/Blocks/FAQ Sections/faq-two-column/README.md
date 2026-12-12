# Two-column FAQ

Sticky intro and contact card on the left, an accordion of questions on the right.

- **Type:** block
- **Category:** FAQ Sections
- **Source:** https://velora.colorlib.com/blocks/faq-sections#faq-two-column
- **Registry:** https://velora.colorlib.com/r/faq-two-column.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/faq-two-column.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/faq-two-column
```

## Files

- `faq-two-column.tsx`

## Dependencies

- npm: `lucide-react`
- Velora components (installed alongside by the CLI; also in this library): `blur-fade`, `spotlight-card`
- shadcn/ui primitives / helpers: `utils`, `accordion`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { FaqTwoColumn } from "@/components/blocks/faq-two-column";

export default function FaqTwoColumnDemo() {
  return <FaqTwoColumn />;
}
```
