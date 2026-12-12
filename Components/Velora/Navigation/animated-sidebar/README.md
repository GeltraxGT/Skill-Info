# Animated Sidebar

Icon rail that expands on hover or focus and turns into a drawer on narrow screens.

- **Type:** component
- **Category:** Navigation
- **Size:** 2.9 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/animated-sidebar
- **Registry:** https://velora.colorlib.com/r/animated-sidebar.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/animated-sidebar.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/animated-sidebar
```

## Files

- `animated-sidebar.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### Sidebar
- `pinned?: boolean` — Controlled pinned-open state of the desktop rail
- `defaultPinned?: boolean` (default `false`) — Initial pinned state when uncontrolled
- `onPinnedChange?: (pinned: boolean) => void` — Called when the pin toggle is pressed
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

#### SidebarBody
- `logo?: React.ReactNode` — Icon-sized mark, always visible
- `title?: React.ReactNode` — Product name next to the logo; fades in with the labels
- `footer?: React.ReactNode` — Links pinned to the bottom (e.g. settings or the account)
- `label?: string` (default `"Main"`) — Accessible name of the navigation landmark
- `pinnable?: boolean` (default `true`) — Show the "Keep expanded" toggle at the bottom of the rail
- `className?: string` — Classes for the navigation panel (rail and drawer)
- `children: React.ReactNode` — SidebarLink elements

#### SidebarLink
- `icon: React.ReactNode` — Icon shown in both collapsed and expanded states
- `label: string` — Link text; stays the accessible name while the rail is collapsed
- `active?: boolean` (default `false`) — Marks the current page (sets aria-current="page")
- …and every `React.AnchorHTMLAttributes<HTMLAnchorElement>` prop

## Accessibility

- Reduced motion: The rail snaps between its collapsed and expanded widths, labels appear without fading and the drawer opens without sliding.
- Keyboard: Links are native anchors; tabbing into the rail expands it. In the narrow layout the menu button opens a modal drawer that keeps Tab inside, closes on Escape or a backdrop click, and returns focus to the button.
- Screen readers: A nav landmark (label prop) of links with aria-current on the active page; collapsed labels are only faded, so every link keeps its name, and the menu button reports aria-expanded.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import {
  Bell,
  FolderKanban,
  LayoutDashboard,
  Settings,
  Users,
} from "lucide-react";

import {
  Sidebar,
  SidebarBody,
  SidebarLink,
} from "@/components/velora/animated-sidebar";

const links = [
  { label: "Dashboard", icon: <LayoutDashboard />, active: true },
  { label: "Projects", icon: <FolderKanban /> },
  { label: "Team", icon: <Users /> },
  { label: "Notifications", icon: <Bell /> },
];

export default function AnimatedSidebarDemo() {
  return (
    <Sidebar className="h-96 w-full overflow-hidden rounded-xl border bg-background">
      <SidebarBody
        logo={
          <span className="size-7 rounded-lg bg-linear-to-br from-brand-from via-brand-via to-brand-to" />
        }
        title="Northwind"
        footer={<SidebarLink href="#settings" label="Settings" icon={<Settings />} />}
      >
        {links.map((link) => (
          <SidebarLink
            key={link.label}
            href={`#${link.label.toLowerCase()}`}
            label={link.label}
            icon={link.icon}
            active={link.active}
          />
        ))}
      </SidebarBody>
      <main className="@container flex-1 space-y-4 overflow-auto p-6">
        <h2 className="text-lg font-semibold">Dashboard</h2>
        <p className="max-w-md text-sm text-muted-foreground">
          Hover the rail or Tab into it to expand it. Pin it open with the
          toggle at the bottom.
        </p>
        <div className="grid gap-3 @lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-24 rounded-xl border bg-muted/50" />
          ))}
        </div>
        <div className="h-32 rounded-xl border bg-muted/50" />
      </main>
    </Sidebar>
  );
}
```
