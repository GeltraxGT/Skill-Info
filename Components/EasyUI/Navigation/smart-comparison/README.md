# Smart Comparison

An interactive feature matrix and SaaS tier comparison component featuring live difference filtering, collapsible specification categories, search indexing, and mobile card toggle.

_Interactive tier comparison matrix with difference filtering_

- **Category:** Navigation
- **Source:** https://easyui.site/components/smart-comparison
- **Registry:** https://easyui.site/r/smart-comparison.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/SmartComparison.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-19
- **Badges:** Feature Matrix, SaaS Pricing, Diff Filter

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/smart-comparison
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/smart-comparison.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `smart-comparison.tsx` | `src/components/ui/SmartComparison.tsx` | `components/ui/smart-comparison.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Live "Differences Only" filter to instantly surface plan divergence
- Integrated feature keyword search with real-time row matching
- Collapsible category groups with spring height transitions
- Segmented mobile plan selector avoiding wide horizontal table scrolling
- Contextual info tooltips and custom value cell rendering

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `plans` | `ComparisonPlan[]` | `[]` | Array of plans/tiers containing pricing and metadata |
| `categories` | `ComparisonCategory[]` | `[]` | Grouped feature categories with plan-specific values |
| `defaultPlanId` | `string` | `featured plan or plans[0].id` | Initial plan selected on mobile viewports |
| `enableSearch` | `boolean` | `true` | Whether to show the instant feature search input |
| `enableDiffFilter` | `boolean` | `true` | Whether to render the "Differences Only" toggle button |
| `className` | `string` | `undefined` | Optional CSS class name for container |

## Accessibility

- Semantic region container with ARIA labels
- Keyboard accessible category accordions and tooltips
- High-contrast state indicators with screen reader readable labels

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { SmartComparison } from "@/components/ui/smart-comparison";

const plans = [
  { id: "hobby", name: "Hobby", tagline: "For side projects", price: "$0", billingPeriod: "mo" },
  { id: "pro", name: "Pro", tagline: "For fast-moving teams", price: "$29", billingPeriod: "mo", featured: true, badge: "Popular" },
  { id: "enterprise", name: "Enterprise", tagline: "Dedicated compliance", price: "Custom", billingPeriod: "yr" },
];

const categories = [
  {
    id: "compute",
    title: "Compute & Scale",
    features: [
      { id: "bandwidth", name: "Global Bandwidth", values: { hobby: "100 GB", pro: "1 TB", enterprise: "Unlimited" } },
      { id: "regions", name: "Multi-Region Routing", values: { hobby: false, pro: true, enterprise: true } },
      { id: "concurrency", name: "Max Concurrency", values: { hobby: "10", pro: "250", enterprise: "Dedicated" } },
    ],
  },
];

export function Demo() {
  return <SmartComparison plans={plans} categories={categories} />;
}
```
