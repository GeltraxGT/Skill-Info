# Morphing Dialog

An expandable card trigger that fluidly morphs into a centered dialog without jarring popup animations.

_Seamless shared layoutId card to modal transition_

- **Category:** Overlays
- **Source:** https://easyui.site/components/morphing-dialog
- **Registry:** https://easyui.site/r/morphing-dialog.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/MorphingDialog.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-14
- **Badges:** Shared Layout, Spring Physics, Zero Layout Shift

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/morphing-dialog
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/morphing-dialog.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `morphing-dialog.tsx` | `src/components/ui/MorphingDialog.tsx` | `components/ui/morphing-dialog.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |
| `AccessibleDialog.tsx` | `src/lib/AccessibleDialog.tsx` | `lib/AccessibleDialog.tsx` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Framer Motion layoutId continuous surface expansion
- Esc key dismissal and backdrop click support
- Body scroll lock handling during active state

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `string` | `Required` | Dialog header title |
| `subtitle` | `string` | `undefined` | Secondary header description |
| `trigger` | `(open: () => void) => ReactNode` | `Required` | Render trigger button or card |

## Accessibility

- Traps focus and sets aria-modal="true"
- Closes on Escape key press with focus restoration

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { MorphingDialog } from "@/components/ui/morphing-dialog";

export function Demo() {
  return (
    <MorphingDialog
      title="API Key Configuration"
      subtitle="Manage fine-grained token permissions"
      trigger={(open) => (
        <button onClick={open} className="px-4 py-2 bg-neutral-900 border border-neutral-800 rounded-lg text-sm">
          Configure Keys
        </button>
      )}
    >
      <p className="text-sm text-neutral-300">Set read/write boundaries for automation tasks.</p>
    </MorphingDialog>
  );
}
```
