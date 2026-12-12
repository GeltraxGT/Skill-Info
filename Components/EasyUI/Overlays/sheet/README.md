# Sheet

A draggable sheet / drawer that slides in from any side and can be dragged away to dismiss — swipe left/right sheets anywhere on touch, top/bottom sheets via the grab handle. Springs back if you let go early.

_Drag-to-dismiss sheet with spring physics_

- **Category:** Overlays
- **Source:** https://easyui.site/components/sheet
- **Registry:** https://easyui.site/r/sheet.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/sheet.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-10-11
- **Badges:** Drag to Dismiss, Spring Physics, Accessible, Light & Dark

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/sheet
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/sheet.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `sheet.tsx` | `src/components/ui/sheet.tsx` | `components/ui/sheet.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Four sides: right, left, top, bottom with directional drag-to-dismiss
- Touch: swipe left/right sheets anywhere; top/bottom sheets use the grab handle
- Springs back when released early; rubber-band elastic resistance
- Portal rendering, focus trap + focus return, Esc, scroll lock without layout shift
- ARIA dialog wired to SheetTitle/SheetDescription; backdrop click closes

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | `undefined` | Controlled open state (on Sheet) |
| `defaultOpen` | `boolean` | `false` | Initial open state (uncontrolled) |
| `onOpenChange` | `(open: boolean) => void` | `undefined` | Open state change callback |
| `side` | `'right' \| 'left' \| 'top' \| 'bottom'` | `'right'` | Side the sheet slides in from (on SheetContent) |
| `showClose` | `boolean` | `true` | Show the built-in close button |
| `className` | `string` | `undefined` | Additional class for the panel |

## Accessibility

- role="dialog" with aria-modal, labelled by SheetTitle, described by SheetDescription
- Focus is trapped inside and returned to the trigger on close; Escape dismisses
- Body scroll locks while open with scrollbar-width compensation (no layout shift)

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import {
  Sheet, SheetBody, SheetClose, SheetContent, SheetDescription,
  SheetFooter, SheetHeader, SheetTitle, SheetTrigger,
} from "@/components/ui/sheet";

<Sheet>
  <SheetTrigger className="h-9 rounded-lg bg-neutral-900 px-4 text-sm text-white dark:bg-white dark:text-neutral-900">
    Open
  </SheetTrigger>

  <SheetContent side="right">
    <SheetHeader>
      <SheetTitle>Edit profile</SheetTitle>
      <SheetDescription>Make changes, then save.</SheetDescription>
    </SheetHeader>
    <SheetBody>{/* scrolls on its own */}</SheetBody>
    <SheetFooter>
      <SheetClose>Cancel</SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>
```
