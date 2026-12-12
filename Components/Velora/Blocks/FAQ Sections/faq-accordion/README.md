# Centered FAQ accordion

Centered heading over an accordion of eight questions, closed by a contact row.

- **Type:** block
- **Category:** FAQ Sections
- **Source:** https://velora.colorlib.com/blocks/faq-sections#faq-accordion
- **Registry:** https://velora.colorlib.com/r/faq-accordion.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/faq-accordion.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/faq-accordion
```

## Files

- `faq-accordion.tsx`

## Dependencies

- npm: `lucide-react`
- Velora components (installed alongside by the CLI; also in this library): `avatar-circles`, `blur-fade`, `grid-pattern`
- shadcn/ui primitives / helpers: `utils`, `accordion`, `button`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { FaqAccordion } from "@/components/blocks/faq-accordion";

export default function FaqAccordionDemo() {
  return <FaqAccordion />;
}
```
