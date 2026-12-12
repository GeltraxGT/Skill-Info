# Featured testimonial

One rotating quote with crossfading portraits, framed by a beam card over a row of counting stats.

- **Type:** block
- **Category:** Testimonial Sections
- **Source:** https://velora.colorlib.com/blocks/testimonial-sections#testimonials-featured
- **Registry:** https://velora.colorlib.com/r/testimonials-featured.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/testimonials-featured.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/testimonials-featured
```

## Files

- `testimonials-featured.tsx`

## Dependencies

- npm: `lucide-react`
- Velora components (installed alongside by the CLI; also in this library): `animated-testimonials`, `blur-fade`, `border-beam`, `grid-pattern`, `number-ticker`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { TestimonialsFeatured } from "@/components/blocks/testimonials-featured";

export default function TestimonialsFeaturedDemo() {
  return <TestimonialsFeatured />;
}
```
