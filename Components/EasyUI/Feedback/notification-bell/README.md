# Notification Bell

An interactive notification trigger with animated badge counter, arrival shake feedback, and dropdown panel.

_Adaptive notification badge & animated alert drawer_

- **Category:** Feedback
- **Source:** https://easyui.site/components/notification-bell
- **Registry:** https://easyui.site/r/notification-bell.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/NotificationBell.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-24
- **Badges:** Framer Motion, Spring Physics, Feedback, Overlays

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/notification-bell
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/notification-bell.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `notification-bell.tsx` | `src/components/ui/NotificationBell.tsx` | `components/ui/notification-bell.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Subtle rotational bell shake when new unread notifications arrive
- Spring-animated counter badge with overflow truncation (99+)
- Floating backdrop-blur panel with individual mark-as-read and mark-all-read controls
- Click-outside dismissal and accessible keyboard escape handling

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `notifications` | `Notification[]` | `` | Array of notification objects (id, message, timestamp, read) |
| `onMarkAsRead` | `(id: string) => void` | `` | Handler fired when an individual notification is marked read |
| `onMarkAllAsRead` | `() => void` | `undefined` | Handler to clear all active badges |
| `isOpen` | `boolean` | `undefined` | Controlled open state of notification drawer |
| `onOpenChange` | `(isOpen: boolean) => void` | `undefined` | Callback on panel open/close |
| `showCount` | `boolean` | `true` | Displays numeric badge instead of minimal red dot |

## Accessibility

- Dynamic aria-expanded and descriptive aria-label with unread count
- Full keyboard navigation with Tab, Enter, and Escape shortcuts
- Contrast compliant with WCAG AA standards

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { useState } from "react";
import { NotificationBell } from "@/components/ui/notification-bell";

export function Demo() {
  const [items, setItems] = useState([
    { id: '1', message: 'Edge build deployment finished in 38s.', timestamp: 'Just now', read: false },
    { id: '2', message: 'New API token generated for production.', timestamp: '12m ago', read: false },
  ]);

  const handleMarkRead = (id: string) => {
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  return (
    <NotificationBell
      notifications={items}
      onMarkAsRead={handleMarkRead}
      onMarkAllAsRead={() => setItems((prev) => prev.map((n) => ({ ...n, read: true })))}
    />
  );
}
```
