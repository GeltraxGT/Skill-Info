# Tabbed product tour

Product tour with animated tabs; each tab pairs short copy and a checklist with a Tailwind-built app mock.

- **Type:** block
- **Category:** Feature Sections
- **Source:** https://velora.colorlib.com/blocks/feature-sections#features-tabs
- **Registry:** https://velora.colorlib.com/r/features-tabs.json
- **License:** MIT (see `../../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/features-tabs.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/features-tabs
```

## Files

- `features-tabs.tsx`

## Dependencies

- npm: `lucide-react`
- Velora components (installed alongside by the CLI; also in this library): `animated-tabs`, `blur-fade`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Example

Composed minimal usage (upstream publishes no example for blocks; adjust copy/props as needed):

```tsx
import { FeaturesTabs } from "@/components/blocks/features-tabs";

export default function FeaturesTabsDemo() {
  return <FeaturesTabs />;
}
```
