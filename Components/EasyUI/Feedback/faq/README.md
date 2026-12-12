# FAQ

An expandable accordion FAQ component with smooth spring height calculation, single/multi-open modes, category filtering, search, and full ARIA keyboard accessibility.

_Expandable spring-physics accordion with search & category filtering_

- **Category:** Feedback
- **Source:** https://easyui.site/components/faq
- **Registry:** https://easyui.site/r/faq.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/FAQ.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-19
- **Badges:** FAQ, Accordion, Spring Physics, Searchable, Accessible

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/faq
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/faq.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `faq.tsx` | `src/components/ui/FAQ.tsx` | `components/ui/faq.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Smooth height calculation and rotation via Framer Motion springGentle
- Single-open accordion or multi-open simultaneous expansion modes
- Controlled and uncontrolled state management (openIds / defaultOpen)
- Integrated search filter bar and optional category filter pills
- Two layout modes: Unified grouped card or separated individual cards
- Full keyboard accessibility (Space, Enter, Tab) and ARIA attributes

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `FAQItem[]` | `[]` | Array of FAQ items with id, question, answer, category, badge, icon |
| `allowMultiple` | `boolean` | `false` | Allows multiple accordion items to remain open simultaneously |
| `defaultOpen` | `string[] \| string` | `undefined` | Default expanded item ID(s) on initial mount |
| `openIds` | `string[]` | `undefined` | Controlled list of currently expanded item IDs |
| `onOpenChange` | `(ids: string[]) => void` | `undefined` | Callback fired when open item selection changes |
| `iconStyle` | `'chevron' \| 'plus-minus' \| 'custom'` | `'chevron'` | Indicator icon style |
| `searchable` | `boolean` | `false` | Displays search filter bar above FAQ items |
| `showCategories` | `boolean` | `false` | Displays category filter pills above items |
| `variant` | `'unified' \| 'separated'` | `'unified'` | Visual presentation layout |

## Accessibility

- aria-expanded state and aria-controls linking button headers to content regions
- Semantic role="region" and aria-labelledby on accordion content panels
- Keyboard activation via Space and Enter with sky focus ring
- Respects prefers-reduced-motion media query

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { FAQ } from "@/components/ui/faq";

export function Demo() {
  return (
    <FAQ
      allowMultiple
      searchable
      items={[
        {
          id: "1",
          question: "What makes EasyUI different?",
          answer: "EasyUI is distributed directly into your codebase via the official shadcn CLI, powered by spring physics rather than rigid ease-in-out transitions."
        },
        {
          id: "2",
          question: "Can I customize the styling?",
          answer: "Yes! All components are built with standard Tailwind CSS utility classes and clean React TypeScript code with zero proprietary wrappers."
        }
      ]}
    />
  );
}
```
