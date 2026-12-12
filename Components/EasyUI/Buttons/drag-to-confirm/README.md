# Drag to Confirm

A minimalist physical drag-to-confirm slider for high-stakes and destructive actions, equipped with progressive track fill physics, spring snapback resistance, full light/dark theme adaptation, and accessible keyboard controls.

_Spring-resistant slider for confirming destructive or critical operations_

- **Category:** Buttons
- **Source:** https://easyui.site/components/drag-to-confirm
- **Registry:** https://easyui.site/r/drag-to-confirm.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/DragToConfirm.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-21
- **Badges:** Confirmation, Gesture Physics, Safety Controls, Light & Dark

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/drag-to-confirm
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/drag-to-confirm.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `drag-to-confirm.tsx` | `src/components/ui/DragToConfirm.tsx` | `components/ui/drag-to-confirm.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Clean minimalist pill geometry with seamless light and dark mode theme compatibility
- Dynamic progressive track fill that physically tracks the handle as you drag
- Physical gesture drag handle with calibrated spring snapback upon incomplete drags
- Supports Delete, Archive, Confirm, Submit, and Unlock action profiles with custom sizes (sm, md, lg)
- Automatic post-confirmation reset timer with customizable delay or controlled state support
- Full keyboard accessibility (Space, Enter, ArrowRight to trigger) and mobile haptic vibration feedback

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` | `'Slide to confirm'` | Action instruction text rendered along track |
| `confirmedLabel` | `string` | `'Confirmed ✓'` | Text shown when slider locks into completion |
| `actionType` | `'delete' \| 'archive' \| 'confirm' \| 'submit' \| 'unlock' \| 'continue'` | `'confirm'` | Action preset style and icon archetype |
| `variant` | `'default' \| 'danger' \| 'warning' \| 'info' \| 'success'` | `undefined` | Visual tone variant override |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Slider dimension profile (sm: 40px, md: 48px, lg: 54px) |
| `icon` | `React.ReactNode` | `undefined` | Custom idle state icon rendered inside thumb |
| `confirmedIcon` | `React.ReactNode` | `undefined` | Custom confirmed state icon rendered inside thumb |
| `isConfirmed` | `boolean` | `undefined` | Controlled confirmation state |
| `onConfirm` | `() => void` | `undefined` | Callback triggered upon successful confirmation completion |
| `onReset` | `() => void` | `undefined` | Callback triggered upon slider reset |
| `autoResetDelay` | `number` | `2500` | Milliseconds before resetting back to start (0 to disable) |
| `haptic` | `boolean` | `true` | Triggers subtle vibration feedback upon confirmation |
| `disabled` | `boolean` | `false` | Disables slider gesture and interaction |

## Accessibility

- Accessible role="slider" with aria-valuemin, aria-valuemax, and aria-valuenow attributes
- Focus-visible ring around draggable handle for keyboard navigators
- Space, Enter, and ArrowRight keys trigger animated confirmation sequence
- Screen reader fallback action button for assistive tech users
- Respects prefers-reduced-motion system preference

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { DragToConfirm } from "@/components/ui/drag-to-confirm";

export function Demo() {
  return (
    <DragToConfirm
      actionType="delete"
      size="md"
      label="Slide to delete database →"
      confirmedLabel="Database Deleted ✓"
      onConfirm={() => console.log('Destroy action confirmed')}
    />
  );
}
```
