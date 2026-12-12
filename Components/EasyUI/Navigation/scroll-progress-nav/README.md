# Scroll Progress Navigation

A floating table-of-contents navigation pill that tracks scroll depth, dynamically morphs between resting and floating states, highlights active sections, and enables smooth scrolling.

_Floating progress navigation pill tracking scroll depth and active document headings_

- **Category:** Navigation
- **Source:** https://easyui.site/components/scroll-progress-nav
- **Registry:** https://easyui.site/r/scroll-progress-nav.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/ScrollProgressNav.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-21
- **Badges:** Navigation, Scroll Physics, Floating

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/scroll-progress-nav
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/scroll-progress-nav.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `scroll-progress-nav.tsx` | `src/components/ui/ScrollProgressNav.tsx` | `components/ui/scroll-progress-nav.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Real-time document scroll progress bar integrated along the pill boundary
- Shared layout pill indicator smoothly moving between active headings
- Seamless transition from static page banner to compact floating island
- Smooth scroll anchoring with customizable offset threshold
- Mobile-optimized responsive compact menu preventing content obstruction

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `sections` | `NavSectionItem[]` | `[...]` | Navigation links with IDs, index numbers, and labels |
| `scrollThreshold` | `number` | `150` | Scroll distance in px before morphing into floating pill |
| `activeId` | `string` | `undefined` | Controlled active section ID override |
| `onSectionClick` | `(id: string) => void` | `undefined` | Callback fired when user selects a section |
| `position` | `'top-center' \| 'bottom-center' \| 'top-right'` | `'top-center'` | Screen anchor position |

## Accessibility

- Semantic nav element with aria-label="Table of contents"
- Keyboard navigable tab order and focus-visible outlines
- Smooth scroll honors prefers-reduced-motion settings

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { ScrollProgressNav } from "@/components/ui/scroll-progress-nav";

export function Demo() {
  return (
    <ScrollProgressNav
      sections={[
        { id: "overview", index: "01", label: "Overview" },
        { id: "features", index: "02", label: "Features" },
        { id: "components", index: "03", label: "Components" },
        { id: "docs", index: "04", label: "Documentation" }
      ]}
    />
  );
}
```
