# SettleModal

A modal whose content has a tiny scale/settle instead of a generic fade. The panel scales 0.94 -> 1.02 -> 1.0 with a small y travel, then the inner content layers its own gentle settle on top.

_Content scales and settles, never fades_

- **Category:** Overlays
- **Source:** https://easyui.site/components/settle-modal
- **Registry:** https://easyui.site/r/settle-modal.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/SettleModal.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-03
- **Badges:** Scale Settle, Layered Motion, Accessible, Light & Dark

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/settle-modal
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/settle-modal.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `settle-modal.tsx` | `src/components/ui/SettleModal.tsx` | `components/ui/settle-modal.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `AccessibleDialog.tsx` | `src/lib/AccessibleDialog.tsx` | `lib/AccessibleDialog.tsx` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Panel animates scale 0.94 -> 1.02 -> 1.0 with ease-soft curve for a tactile "settle"
- Inner content has its own layered scale-up (0.98 -> 1.0) for a nested feel
- Escape key dismisses; backdrop click closes by default (toggle via closeOnBackdrop)
- Scroll lock while open; restores previous overflow on close
- Three size presets (sm / md / lg) with optional title, description, and footer slots

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | `undefined` | Whether the modal is open |
| `onClose` | `() => void` | `undefined` | Called when the modal should close |
| `title` | `React.ReactNode` | `undefined` | Optional title rendered at the top |
| `description` | `React.ReactNode` | `undefined` | Optional secondary description below the title |
| `children` | `React.ReactNode` | `undefined` | Main content area |
| `footer` | `React.ReactNode` | `undefined` | Footer area, typically action buttons |
| `hideCloseButton` | `boolean` | `false` | Hide the close (X) button |
| `closeOnBackdrop` | `boolean` | `true` | Click on backdrop closes the modal |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Maximum width preset |

## Accessibility

- role="dialog" with aria-modal="true" and aria-labelledby wired to the title
- Body scroll lock while open; restored on close
- Escape key dismisses; focus-ring on the close button
- Reduced-motion users get the same content but the entry curve is shorter

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { useState } from "react";
import { SettleModal } from "@/components/ui/settle-modal";
import { PressButton } from "@/components/ui/press-button";

export function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <PressButton onClick={() => setOpen(true)}>Open modal</PressButton>
      <SettleModal
        open={open}
        onClose={() => setOpen(false)}
        title="Confirm archive"
        description="Archived projects can be restored within 30 days."
        footer={
          <>
            <PressButton variant="ghost" onClick={() => setOpen(false)}>Cancel</PressButton>
            <PressButton variant="primary" onClick={() => setOpen(false)}>Archive</PressButton>
          </>
        }
      >
        <p className="text-sm text-[#A1A1A1] leading-relaxed">
          This project and its 14 components will be moved to the archive.
        </p>
      </SettleModal>
    </>
  );
}
```
