# Undo Toast

An advanced undo notification toast featuring an interactive progress countdown, pause-on-hover mechanics, action reversal animation, and versatile position anchoring.

_Refined undo notification with real-time countdown progress and reversal animation_

- **Category:** Feedback
- **Source:** https://easyui.site/components/undo-toast
- **Registry:** https://easyui.site/r/undo-toast.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/UndoToast.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-21
- **Badges:** Notification, Feedback, Timer Physics

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/undo-toast
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/undo-toast.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `undo-toast.tsx` | `src/components/ui/UndoToast.tsx` | `components/ui/undo-toast.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Real-time smooth countdown progress bar illustrating time window remaining
- Intelligent pause-on-hover physics so users never miss undo deadlines
- Visual state morphing upon clicking Undo before gentle dismissal
- Configurable multi-corner positioning (top, bottom, center, corners)
- Multiple semantically tinted variants: Default, Success, Warning, Error, and Info

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | `true` | Visibility state of the undo toast |
| `title` | `string` | `'Project archived'` | Primary notification message title |
| `description` | `string` | `'Changes will be permanent in a few seconds'` | Optional descriptive subtitle |
| `undoLabel` | `string` | `'Undo'` | Label for undo action trigger |
| `restoredMessage` | `string` | `'Restored successfully'` | Title displayed when action has been reversed |
| `duration` | `number` | `5000` | Duration in milliseconds before auto-dismissal |
| `variant` | `'default' \| 'success' \| 'warning' \| 'error' \| 'info'` | `'default'` | Semantic visual tone |
| `position` | `'top-left' \| 'top-center' \| 'top-right' \| 'bottom-left' \| 'bottom-center' \| 'bottom-right'` | `'bottom-center'` | Screen placement |
| `onUndo` | `() => void` | `undefined` | Callback fired when user clicks Undo |
| `onDismiss` | `() => void` | `undefined` | Callback fired when toast closes or expires |
| `showProgress` | `boolean` | `true` | Whether to show the countdown bar |

## Accessibility

- ARIA live role="status" announcements for screen readers
- Full keyboard accessibility for Undo and Close buttons
- Respects reduced motion preferences by bypassing entry translations

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { UndoToast } from "@/components/ui/undo-toast";

export function Demo() {
  const [show, setShow] = useState(true);

  return (
    <UndoToast
      open={show}
      title="File deleted"
      description="Item moved to trash"
      duration={5000}
      onUndo={() => console.log('Action reversed')}
      onDismiss={() => setShow(false)}
    />
  );
}
```
