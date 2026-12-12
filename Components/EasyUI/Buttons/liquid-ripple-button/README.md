# Liquid Ripple Button

A tactile button whose pointer-origin ripple and subtle wave layer make press feedback feel fluid.

_Pointer-origin liquid press feedback_

- **Category:** Buttons
- **Source:** https://easyui.site/components/liquid-ripple-button
- **Registry:** https://easyui.site/r/liquid-ripple-button.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/LiquidRippleButton.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-28
- **Badges:** Button, Pointer Feedback, Reduced Motion

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/liquid-ripple-button
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/liquid-ripple-button.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `liquid-ripple-button.tsx` | `src/components/ui/LiquidRippleButton.tsx` | `components/ui/liquid-ripple-button.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Ripple originates from the actual press point
- Slow secondary wave remains below the label and icon
- Primary and secondary variants match EasyUI button surfaces

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `ReactNode` | `'Run interaction'` | Button content |
| `variant` | `'primary' \| 'secondary'` | `'primary'` | Visual style variant |

## Accessibility

- Uses a semantic button and preserves native keyboard activation
- Reduced motion removes ripple and wave animation while retaining press state

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { LiquidRippleButton } from "@/components/ui/liquid-ripple-button";

export function Demo() {
  return <LiquidRippleButton variant="secondary">Generate preview</LiquidRippleButton>;
}
```
