# DrawCheckbox

A checkbox whose checkmark draws itself (path length animation) and settles with a tiny overshoot. The box scales from 0.9 -> 1.04 -> 1.0 for a tactile snap feel.

_Checkmark draws itself, then settles_

- **Category:** Forms
- **Source:** https://easyui.site/components/draw-checkbox
- **Registry:** https://easyui.site/r/draw-checkbox.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/DrawCheckbox.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-03
- **Badges:** Path Draw, Overshoot, Indeterminate, Light & Dark

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/draw-checkbox
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/draw-checkbox.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `draw-checkbox.tsx` | `src/components/ui/DrawCheckbox.tsx` | `components/ui/draw-checkbox.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Checkmark animates via stroke-dashoffset (path length 0 -> 1) with a snappy draw curve
- Box scales 0.9 -> 1.04 -> 1.0 for a tiny physical overshoot, then settles
- Indeterminate state draws a bar from left to right via scaleX origin
- Accent background swaps to var(--accent) when checked — theme aware
- Full controlled / uncontrolled state support, plus ref forwarding

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `React.ReactNode` | `undefined` | Label text displayed next to the box |
| `description` | `string` | `undefined` | Helper text below the label |
| `indeterminate` | `boolean` | `false` | When true, renders a horizontal bar instead of a checkmark |
| `checked` | `boolean` | `undefined` | Controlled checked state |
| `defaultChecked` | `boolean` | `false` | Initial checked state (uncontrolled) |
| `disabled` | `boolean` | `false` | Prevents interaction |

## Accessibility

- Hidden native <input type="checkbox"> preserves semantics and screen-reader support
- Visible box is a label proxy — clicking it forwards to the native input
- Disabled state communicated both visually and via aria-disabled

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { DrawCheckbox } from "@/components/ui/draw-checkbox";

export function Demo() {
  return (
    <div className="space-y-3">
      <DrawCheckbox label="Email me product updates" description="We send about one email per month." defaultChecked />
      <DrawCheckbox label="Indeterminate option" indeterminate />
      <DrawCheckbox label="Accept terms" />
    </div>
  );
}
```
