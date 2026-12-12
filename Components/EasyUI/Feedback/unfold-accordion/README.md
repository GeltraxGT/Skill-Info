# UnfoldAccordion

An accordion whose content unfolds with the chevron and spacing moving together. The chevron rotates 180° while the content height expands and the inner content slides up to close the gap, producing a single, fluid motion.

_Content unfolds with chevron and spacing_

- **Category:** Feedback
- **Source:** https://easyui.site/components/unfold-accordion
- **Registry:** https://easyui.site/r/unfold-accordion.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/UnfoldAccordion.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-03
- **Badges:** Coordinated Motion, Spring Height, Accessible, Light & Dark

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/unfold-accordion
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/unfold-accordion.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `unfold-accordion.tsx` | `src/components/ui/UnfoldAccordion.tsx` | `components/ui/unfold-accordion.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Chevron rotation, content height, and inner content slide are tuned to overlap
- Inner content uses a slightly faster ease so it "leads" the chevron by a hair
- Spring-based height expansion (springGentle) for a calm, continuous feel
- Single-open by default; allowMultiple for multi-open mode
- Light/dark theme aware — works in both palettes

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `UnfoldAccordionItem[]` | `[]` | Array of accordion items |
| `allowMultiple` | `boolean` | `false` | Allow multiple items open at once |
| `defaultOpen` | `string[]` | `[]` | Ids of items open by default |

## Accessibility

- aria-expanded reflects open state on the trigger button
- Native <button> semantics for keyboard activation
- Focus-ring visible on keyboard navigation

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { UnfoldAccordion } from "@/components/ui/unfold-accordion";

export function Demo() {
  return (
    <UnfoldAccordion
      defaultOpen={["design"]}
      items={[
        {
          id: "design",
          title: "Design tokens",
          subtitle: "Foundations",
          content: "A small set of variables for color, type, and spacing. Each token is named for its role, not its value, so themes can be swapped without rewriting components.",
        },
        {
          id: "motion",
          title: "Motion language",
          subtitle: "Spring physics",
          content: "Every transition is a spring with explicit mass, stiffness, and damping. Linear easing is reserved for color and opacity only.",
        },
        {
          id: "shipping",
          title: "Shipping workflow",
          subtitle: "From sync to deploy",
          content: "Run component:sync to regenerate the registry, then push. The CI workflow re-validates and re-syncs on every PR.",
        },
      ]}
    />
  );
}
```
