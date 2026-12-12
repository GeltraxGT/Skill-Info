# Grid & Dot Pattern

SVG grid and dot backdrops with maskable depth.

- **Type:** component
- **Category:** Backgrounds
- **Size:** 0.8 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/grid-pattern
- **Registry:** https://velora.colorlib.com/r/grid-pattern.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/grid-pattern.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/grid-pattern
```

## Files

- `grid-pattern.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### GridPattern
- `width?: number` (default `40`)
- `height?: number` (default `40`)
- `x?: number` (default `-1`)
- `y?: number` (default `-1`)
- `squares?: Array<[number, number]>` — Cells to fill, as [col, row] pairs
- `strokeDasharray?: string` (default `"0"`)
- …and every `React.SVGProps<SVGSVGElement>` prop

#### DotPattern
- `width?: number` (default `20`)
- `height?: number` (default `20`)
- `cx?: number` (default `1`)
- `cy?: number` (default `1`)
- `cr?: number` (default `1`)
- …and every `React.SVGProps<SVGSVGElement>` prop

## Accessibility

- Reduced motion: Nothing changes: GridPattern and DotPattern are static SVG patterns with no animation.
- Keyboard: Decorative; nothing to operate.
- Screen readers: Decorative; both SVGs are aria-hidden.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { DotPattern, GridPattern } from "@/components/velora/grid-pattern";

export default function GridPatternDemo() {
  return (
    <div className="relative flex min-h-80 w-full items-center justify-center overflow-hidden rounded-xl border bg-background">
      <GridPattern
        width={40}
        height={40}
        squares={[
          [1, 1],
          [4, 2],
          [2, 5],
          [6, 4],
          [3, 7],
        ]}
        className="fill-brand/10 stroke-border mask-[linear-gradient(to_right,black_35%,transparent_65%)]"
      />
      <DotPattern
        width={16}
        height={16}
        className="fill-muted-foreground/40 mask-[linear-gradient(to_right,transparent_35%,black_65%)]"
      />
      <div className="relative px-6 text-center">
        <p className="text-sm font-medium text-muted-foreground">
          Grid pattern · Dot pattern
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-balance">
          Texture that stays out of the way
        </h2>
      </div>
    </div>
  );
}
```
