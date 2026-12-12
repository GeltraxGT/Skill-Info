# PressButton

A button that compresses slightly on press and settles with a tiny natural overshoot for a tactile, physical feel.

_Compresses slightly on press, then settles_

- **Category:** Buttons
- **Source:** https://easyui.site/components/press-button
- **Registry:** https://easyui.site/r/press-button.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/PressButton.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-03
- **Badges:** Spring Press, Squash Physics, Accessible, Light & Dark

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/press-button
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/press-button.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `press-button.tsx` | `src/components/ui/PressButton.tsx` | `components/ui/press-button.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Layered scaleX + scaleY squash for an organic compression on press
- Tunable pressStrength (0-1) to control how much the button compresses
- Snappy spring with a tiny overshoot so the button "settles" instead of snapping
- 4 visual variants: Primary, Secondary, Outline, Ghost — light/dark theme aware
- 4 size dimensions: Small (sm), Medium (md), Large (lg), and square Icon
- Full keyboard accessibility with focus-ring and disabled state

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `'primary' \| 'secondary' \| 'outline' \| 'ghost'` | `'primary'` | Visual presentation style |
| `size` | `'sm' \| 'md' \| 'lg' \| 'icon'` | `'md'` | Dimensions and typography scale |
| `pressStrength` | `number` | `0.04` | Compression amount on press (0-1, clamped 0.01-0.06) |
| `fullWidth` | `boolean` | `false` | Stretches button to 100% width of parent container |
| `disabled` | `boolean` | `false` | Prevents interaction and applies 30% disabled opacity |

## Accessibility

- Native <button> semantics with explicit type="button" default
- Standard focus-ring outline with restrained accent on keyboard :focus-visible
- Disabled state is communicated both visually and via pointer-events
- Respects prefers-reduced-motion via the system spring config

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { PressButton } from "@/components/ui/press-button";

export function Demo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <PressButton variant="primary">Save changes</PressButton>
      <PressButton variant="secondary" pressStrength={0.05}>Cancel</PressButton>
      <PressButton variant="outline">Learn more</PressButton>
      <PressButton variant="ghost">Skip</PressButton>
    </div>
  );
}
```
