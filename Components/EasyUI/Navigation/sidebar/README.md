# Sidebar

A collapsible application sidebar with a hover pill that follows the cursor and a shared-layout active pill that glides between items. Includes nested sections, icon-only mode with tooltips, ⌘B toggle, and a draggable mobile drawer.

_Cursor-following hover pill & gliding active indicator_

- **Category:** Navigation
- **Source:** https://easyui.site/components/sidebar
- **Registry:** https://easyui.site/r/sidebar.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/sidebar.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-10-11
- **Badges:** Layout Springs, Keyboard Friendly, Light & Dark, Mobile Drawer

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/sidebar
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/sidebar.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `sidebar.tsx` | `src/components/ui/sidebar.tsx` | `components/ui/sidebar.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Hover pill tracks the cursor; active pill glides between items with a shared layout spring
- Nested items with animated expand/collapse and active dot indicator
- Icon-only collapse mode with floating tooltips, toggled via ⌘B / Ctrl+B
- Mobile drawer under md with drag-to-dismiss and backdrop blur
- Header and footer slots adapt to the collapsed state via useSidebar()

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `sections` | `SidebarSection[]` | `undefined` | Navigation sections with items, optional titles, badges, and nested children |
| `activeId` | `string` | `undefined` | ID of the active item |
| `onActiveChange` | `(id: string) => void` | `undefined` | Called when an item or child is selected |
| `header` | `React.ReactNode` | `undefined` | Brand/header slot (use useSidebar() to adapt when collapsed) |
| `footer` | `React.ReactNode` | `undefined` | Footer slot above the collapse toggle |
| `collapsed` | `boolean` | `undefined` | Controlled collapsed (icon-only) state |
| `defaultCollapsed` | `boolean` | `false` | Initial collapsed state (uncontrolled) |
| `onCollapsedChange` | `(collapsed: boolean) => void` | `undefined` | Collapse state change callback |
| `mobileOpen` | `boolean` | `undefined` | Controlled mobile drawer open state |
| `onMobileOpenChange` | `(open: boolean) => void` | `undefined` | Mobile drawer open state callback |
| `className` | `string` | `undefined` | Additional class for the aside |

## Accessibility

- aria-current="page" on active items, aria-expanded on parents, aria-label in icon-only mode
- Full keyboard support: Tab focusable items, ⌘B / Ctrl+B toggle, Esc closes the mobile drawer
- Mobile drawer uses role="dialog" with aria-modal and backdrop click to close

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import * as React from "react";
import { Bell, Folder, Home, Inbox, Settings, Users } from "lucide-react";
import { Sidebar, SidebarTrigger, useSidebar, type SidebarSection } from "@/components/ui/sidebar";

const sections: SidebarSection[] = [
  {
    items: [
      { id: "home", label: "Home", icon: <Home /> },
      { id: "inbox", label: "Inbox", icon: <Inbox />, badge: 4 },
    ],
  },
  {
    title: "Workspace",
    items: [
      {
        id: "projects",
        label: "Projects",
        icon: <Folder />,
        children: [
          { id: "active", label: "Active", badge: 12 },
          { id: "archived", label: "Archived" },
        ],
      },
      { id: "team", label: "Team", icon: <Users /> },
      { id: "alerts", label: "Alerts", icon: <Bell /> },
      { id: "settings", label: "Settings", icon: <Settings /> },
    ],
  },
];

export default function Page() {
  const [active, setActive] = React.useState("home");

  return (
    <div className="flex h-screen">
      <Sidebar sections={sections} activeId={active} onActiveChange={setActive} />
      <main className="flex-1 p-4">
        <SidebarTrigger />
      </main>
    </div>
  );
}
```
