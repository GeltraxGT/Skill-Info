# LockInput

A text input whose focus state subtly "locks" into place — a focus ring scales in from the center and the border tweens to active, giving the impression that the input snaps closed on itself.

_Focus state that "locks" into place_

- **Category:** Forms
- **Source:** https://easyui.site/components/lock-input
- **Registry:** https://easyui.site/r/lock-input.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/LockInput.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-03
- **Badges:** Focus Lock, Spring Ring, Accessible, Light & Dark

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/lock-input
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/lock-input.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `lock-input.tsx` | `src/components/ui/LockInput.tsx` | `components/ui/lock-input.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Focus ring scales in from 0.94 to 1.0 with a snappy spring, producing a physical "lock" feel
- Inset border ring fades in alongside the outer focus halo for a layered lock effect
- Icon and label slots adjust contrast on focus to draw the eye inward
- Error state replaces accent with restrained rose and animates message in
- Light/dark theme aware via CSS variables — same code, both themes

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` | `undefined` | Visible label rendered above the input |
| `description` | `string` | `undefined` | Helper text below the input |
| `error` | `string` | `undefined` | Error message; presence triggers danger styling |
| `leftIcon` | `React.ReactNode` | `undefined` | Icon element placed before the input value |
| `rightIcon` | `React.ReactNode` | `undefined` | Icon element placed after the input value |
| `disabled` | `boolean` | `false` | Prevents interaction and applies 30% disabled opacity |

## Accessibility

- Proper <label htmlFor> association for assistive technology
- aria-invalid toggles on error; aria-describedby links helper text
- Restrained focus ring is keyboard-only via :focus-visible-friendly overlay
- Disabled state communicated both visually and via pointer-events

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { LockInput } from "@/components/ui/lock-input";
import { Mail } from "lucide-react";

export function Demo() {
  return (
    <div className="space-y-4 max-w-sm">
      <LockInput
        label="Email"
        type="email"
        placeholder="you@studio.dev"
        leftIcon={<Mail className="w-3.5 h-3.5" />}
        description="We'll send a confirmation link here."
      />
      <LockInput
        label="Workspace"
        placeholder="acme"
        error="That workspace is already taken."
      />
    </div>
  );
}
```
