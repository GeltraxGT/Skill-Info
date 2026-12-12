# Logo Cloud

Customer logos muted until hovered, so they read as texture.

- **Type:** component
- **Category:** Social Proof
- **Size:** 0.8 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/logo-cloud
- **Registry:** https://velora.colorlib.com/r/logo-cloud.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/logo-cloud.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/logo-cloud
```

## Files

- `logo-cloud.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### LogoCloud
- `logos: { name: string; logo: React.ReactNode }[]` — One entry per logo — pass SVGs, `img` elements or plain wordmarks
- `dimUntilHover?: boolean` (default `true`) — Show logos muted until hovered
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

## Accessibility

- Reduced motion: The 300ms fade is removed, so a hovered logo switches straight from dimmed grayscale to full color.
- Keyboard: Decorative; nothing to operate.
- Screen readers: A list with one item per logo, each announced by its `name`; the logo node itself is aria-hidden.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { LogoCloud } from "@/components/velora/logo-cloud";

const chips = ["Astro", "Next.js", "Remix", "Vite", "Nuxt", "SvelteKit"];

export default function LogoCloudDemo() {
  return (
    <LogoCloud
      className="max-w-sm grid-cols-3 gap-6 lg:grid-cols-3"
      logos={chips.slice(0, 6).map((name) => ({
        name,
        logo: <span className="text-sm font-semibold">{name}</span>,
      }))}
    />
  );
}
```
