# StretchSwitch

A toggle switch whose thumb stretches slightly while dragging or pressing, then snaps naturally to its destination via a snappy spring.

_Thumb stretches on press, then snaps_

- **Category:** Forms
- **Source:** https://easyui.site/components/stretch-switch
- **Registry:** https://easyui.site/r/stretch-switch.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/StretchSwitch.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-03
- **Badges:** Stretch Physics, Spring Snap, Accessible, Light & Dark

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/stretch-switch
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/stretch-switch.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `stretch-switch.tsx` | `src/components/ui/StretchSwitch.tsx` | `components/ui/stretch-switch.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Thumb scaleX -> 1.18 / scaleY -> 0.86 while pointer is held for a tactile stretch
- Snappy spring (springSnappy) drives the snap to the new x position on release
- Press state is captured via pointerdown / pointerup, so it works for keyboard activations too
- Controlled / uncontrolled state, with onChange callback
- Light/dark theme aware via CSS variables — works in both palettes

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `checked` | `boolean` | `undefined` | Controlled checked state |
| `defaultChecked` | `boolean` | `false` | Initial checked state (uncontrolled) |
| `disabled` | `boolean` | `false` | Prevents interaction |
| `onChange` | `(checked: boolean) => void` | `undefined` | Called when the switch toggles |
| `label` | `React.ReactNode` | `undefined` | Label text on the left |
| `description` | `string` | `undefined` | Helper text below the label |

## Accessibility

- role="switch" with aria-checked for assistive technology
- Pointer-based stretch effect does not interfere with keyboard activation
- Disabled state communicated both visually and to AT

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { StretchSwitch } from "@/components/ui/stretch-switch";

export function Demo() {
  return (
    <div className="space-y-3 max-w-sm">
      <StretchSwitch
        label="Reduce motion"
        description="Disables parallax and large translations across the app."
        defaultChecked
      />
      <StretchSwitch
        label="Show pre-release features"
        description="Toggle to preview experiments in the dashboard."
      />
    </div>
  );
}
```
