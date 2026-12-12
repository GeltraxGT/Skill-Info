# Notification Stack

A stacked notification card system with physical spring stacking elevation, swipe-to-dismiss drag, and simulation triggers.

_Physics swipe-to-dismiss toast stack_

- **Category:** Feedback
- **Source:** https://easyui.site/components/notification-stack
- **Registry:** https://easyui.site/r/notification-stack.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/NotificationStack.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-04
- **Badges:** Drag Physics, Elevation Stacking, Interactive

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/notification-stack
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/notification-stack.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `notification-stack.tsx` | `src/components/ui/NotificationStack.tsx` | `components/ui/notification-stack.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Interactive drag-to-dismiss with spring rebound
- Dynamic stacking elevation offset and scale
- Expandable history view

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `initialNotifications` | `NotificationItem[]` | `[]` | Initial items |
| `maxVisible` | `number` | `3` | Max stacked cards in compact view |

## Accessibility

- Polite aria-live region announcements
- Dismiss button with accessible label

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { NotificationStack } from "@/components/ui/notification-stack";

export function Demo() {
  return <NotificationStack maxVisible={3} />;
}
```
