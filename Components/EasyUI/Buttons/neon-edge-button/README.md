# Neon Edge Button

A button with a restrained light source travelling around the border while the label remains primary.

_Precise travelling edge light button_

- **Category:** Buttons
- **Source:** https://easyui.site/components/neon-edge-button
- **Registry:** https://easyui.site/r/neon-edge-button.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/NeonEdgeButton.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-28
- **Badges:** Button, CSS Motion, Reduced Motion

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/neon-edge-button
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/neon-edge-button.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `neon-edge-button.tsx` | `src/components/ui/NeonEdgeButton.tsx` | `components/ui/neon-edge-button.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Travelling light follows the button perimeter instead of animating border color
- Neutral glow keeps the effect aligned with EasyUI surfaces
- Still reads as a polished button when motion is disabled

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | `'Deploy preview'` | Button content |
| `speed` | `number` | `1` | Multiplier for the edge-light travel speed |
| `glow` | `boolean` | `true` | Enables the subtle static button glow |

## Accessibility

- Uses a semantic button and focus-visible ring
- Reduced motion stops the travelling light and keeps a static edge highlight

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { NeonEdgeButton } from "@/components/ui/neon-edge-button";

export function Demo() {
  return <NeonEdgeButton>Deploy preview</NeonEdgeButton>;
}
```
