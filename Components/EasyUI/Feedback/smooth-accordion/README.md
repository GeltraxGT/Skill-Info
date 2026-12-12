# Smooth Accordion

An accordion component with physics height transition, rotating chevron indicators, and accessible keyboard toggles.

_Zero-jank spring collapsible content panels_

- **Category:** Feedback
- **Source:** https://easyui.site/components/smooth-accordion
- **Registry:** https://easyui.site/r/smooth-accordion.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/SmoothAccordion.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-05
- **Badges:** Spring Height, Zero Layout Shift, Multi or Single

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/smooth-accordion
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/smooth-accordion.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `smooth-accordion.tsx` | `src/components/ui/SmoothAccordion.tsx` | `components/ui/smooth-accordion.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Spring physics height interpolation
- Zero content clipping or layout jumps
- Single or multi-panel open mode

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `AccordionItem[]` | `[]` | Accordion items |
| `allowMultiple` | `boolean` | `false` | Allow multiple open panels |
| `defaultOpen` | `string[]` | `[]` | Default open item ids |

## Accessibility

- WAI-ARIA accordion pattern
- aria-expanded and aria-controls attributes

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { SmoothAccordion } from "@/components/ui/smooth-accordion";

export function Demo() {
  const items = [
    { id: '1', title: 'How does ownership work?', content: 'You copy the full code directly into your repository.' },
    { id: '2', title: 'Can I customize the springs?', content: 'Yes, all motion tokens are standard Framer Motion props.' }
  ];
  return <SmoothAccordion items={items} defaultOpen={['1']} />;
}
```
