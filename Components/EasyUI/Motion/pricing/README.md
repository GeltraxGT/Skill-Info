# Pricing

A minimal two-tier pricing component for EasyUI. Native to the existing design system, fully theme-aware, with a quiet Free tier and a slightly more attractive Pro tier — without resorting to SaaS marketing tropes.

_Minimal two-tier pricing that belongs in EasyUI_

- **Category:** Motion
- **Source:** https://easyui.site/components/pricing
- **Registry:** https://easyui.site/r/pricing.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/Pricing.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-03
- **Badges:** Light + Dark, Themed, Responsive, Accessible, Reduced Motion

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/pricing
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/pricing.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `pricing.tsx` | `src/components/ui/Pricing.tsx` | `components/ui/pricing.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Two side-by-side pricing cards (Free + Pro) that collapse to a single column on mobile
- Strictly uses EasyUI design tokens — no hardcoded theme colors, automatic light / dark adaptation
- Typography and hierarchy communicate the tier difference; no badges, countdowns, or "best value" stamps
- Pro card receives a subtle surface elevation in light mode and a brighter surface in dark mode
- Pro CTA uses an animated gradient base that drifts on hover (3.6s ease-in-out, background-position slide) plus a one-pass shimmer beam (1.6s) and a subtle scale lift (1.015) — same EasyUI gradient vocabulary as the existing Button.tsx "gradient" variant
- Free CTA mirrors the secondary/outline button tone for clear hierarchy
- Subtle border-color hover, spring enter animation, and focus-visible ring
- Respects prefers-reduced-motion by disabling non-essential motion

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `freeTier` | `PricingTier` | `EasyUI defaults` | Configuration object for the Free tier — { name, tagline, price, cadence, features, ctaLabel, onCtaClick }. Optional: the component ships with sensible EasyUI defaults. |
| `proTier` | `PricingTier` | `EasyUI defaults` | Configuration object for the Pro tier — same shape as freeTier. Optional: defaults to the EasyUI Pro tier ($29, one-time payment). |
| `reverse` | `boolean` | `false` | Swaps the order so Pro is rendered on the left |
| `eyebrow` | `string` | `undefined` | Optional uppercase label rendered above the heading |
| `heading` | `string` | `undefined` | Optional headline rendered above the cards |
| `subheading` | `string` | `undefined` | Optional supporting copy rendered beneath the heading |
| `className` | `string` | `undefined` | Optional Tailwind classes appended to the outer section |

## Accessibility

- Uses a semantic <section> with aria-label="Pricing"
- Feature list rendered as a <ul> with native <li> items for screen readers
- Buttons are real <button> elements with type="button" defaults and visible :focus-visible rings
- CTA color contrast meets WCAG AA in both light and dark themes
- prefers-reduced-motion disables enter, hover, and y-translation motion

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { Pricing } from "@/components/ui/pricing";

export function Demo() {
  // Renders the EasyUI default Free + Pro pair out of the box.
  return <Pricing />;
}
```
