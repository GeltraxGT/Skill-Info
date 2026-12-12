# Bento Grid

Feature bento with hover-reveal CTAs and rich backgrounds.

- **Type:** component
- **Category:** Cards & Layout
- **Size:** 1.0 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/bento-grid
- **Registry:** https://velora.colorlib.com/r/bento-grid.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/bento-grid.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/bento-grid
```

## Files

- `bento-grid.tsx`

## Dependencies

- npm: `lucide-react`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### BentoGrid
- `children: React.ReactNode`
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

#### BentoCard
- `name: string`
- `description: string`
- `background?: React.ReactNode` — Visual filling the card behind the text (chart, image, animation…)
- `icon?: React.ReactNode`
- `href?: string`
- `cta?: string` (default `"Learn more"`)
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

## Accessibility

- Reduced motion: The hover transitions are removed: the CTA link is always shown at the bottom of the card, the text block rests lifted above it, and the background no longer scales on hover.
- Keyboard: The CTA link (rendered when href is set) is reachable with Tab; focusing it reveals it the same way hover does and shows a focus ring.
- Screen readers: Reads the card heading, description and CTA link; the gradient overlay is hidden, but any text inside the background node is read as well.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { BentoCard, BentoGrid } from "@/components/velora/bento-grid";
import { DotPattern } from "@/components/velora/grid-pattern";
import { Meteors } from "@/components/velora/meteors";

export default function BentoGridDemo() {
  return (
    <BentoGrid className="w-full auto-rows-[11rem] grid-cols-2 gap-3">
      <BentoCard
        name="Patterns"
        description="Maskable backdrops."
        background={
          <DotPattern className="[mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        }
      />
      <BentoCard
        name="Meteors"
        description="Streaks of light."
        background={<Meteors number={6} />}
      />
    </BentoGrid>
  );
}
```
