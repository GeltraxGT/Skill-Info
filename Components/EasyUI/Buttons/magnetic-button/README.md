# Magnetic Button

A responsive button with subtle proximity-based physics that pulls towards the cursor on hover and snaps back on departure.

_Cursor-aware spring translation physics_

- **Category:** Buttons
- **Source:** https://easyui.site/components/magnetic-button
- **Registry:** https://easyui.site/r/magnetic-button.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/MagneticButton.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-18
- **Badges:** Spring Physics, Micro-interaction, Tailwind

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/magnetic-button
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/magnetic-button.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `magnetic-button.tsx` | `src/components/ui/MagneticButton.tsx` | `components/ui/magnetic-button.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Spring physics coordinate tracking via Framer Motion
- Configurable pull strength and threshold
- Subtle ambient glow gradient reflection
- Four restrained surface styles: Primary, Secondary, Outline, Ghost

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `strength` | `number` | `0.35` | Cursor pull distance multiplier |
| `variant` | `'primary' \| 'secondary' \| 'outline' \| 'ghost'` | `'primary'` | Visual surface presentation |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Button dimensions and typography |
| `glow` | `boolean` | `true` | Enable subtle background glow on hover |

## Accessibility

- Focus visible ring with restrained cyan accent
- Standard native button semantics & keyboard Enter/Space activation
- Respects prefers-reduced-motion media query

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { MagneticButton } from "@/components/ui/magnetic-button";
import { ArrowUpRight } from "lucide-react";

export function Demo() {
  return (
    <MagneticButton strength={0.4} variant="primary">
      <span>Get Started</span>
      <ArrowUpRight className="w-4 h-4" />
    </MagneticButton>
  );
}
```
