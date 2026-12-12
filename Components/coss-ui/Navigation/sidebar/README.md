# Sidebar (`sidebar`)

A composable, collapsible app sidebar with provider, header, content groups, menus and a mobile sheet variant.

- **Category:** Navigation
- **Library:** cosscom/ui (MIT)
- **Source:** https://github.com/cosscom/ui/blob/30e2d2bc4fdfa71087dd9d14cb309323023e7fd2/packages/ui/src/components/sidebar.tsx
- **Fetched:** 2026-12-12 at commit `30e2d2bc4fdfa71087dd9d14cb309323023e7fd2`
- **npm dependencies:** `@base-ui/react`, `class-variance-authority`, `lucide-react`
- **Imports from this library:** `@coss/ui/components/button`, `@coss/ui/components/input`, `@coss/ui/components/scroll-area`, `@coss/ui/components/separator`, `@coss/ui/components/sheet`, `@coss/ui/components/skeleton`, `@coss/ui/components/tooltip`, `@coss/ui/hooks/use-media-query`, `@coss/ui/lib/utils`
- **Exports:** `SidebarContextProps`, `SidebarContext`, `useSidebar`, `SidebarProvider`, `Sidebar`, `SidebarTrigger`, `SidebarRail`, `SidebarInset`, `SidebarInput`, `SidebarHeader`, `SidebarFooter`, `SidebarSeparator`, `SidebarContent`, `SidebarGroup`, `SidebarGroupLabel`, `SidebarGroupAction`, `SidebarGroupContent`, `SidebarMenu`, `SidebarMenuItem`, `SidebarMenuButton`, `SidebarMenuAction`, `SidebarMenuBadge`, `SidebarMenuSkeleton`, `SidebarMenuSub`, `SidebarMenuSubItem`, `SidebarMenuSubButton`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @coss/sidebar
```

Or copy `sidebar.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared files in `_shared/` (the `cn` helper in `_shared/lib/utils.ts`, composer/chat hooks and lib files, and the theme in `_shared/styles/globals.css`) resolve where the `@coss/ui/...` imports expect them.

## Usage

Upstream ships no example for this component yet. Import it with:

```tsx
import { Sidebar } from "@/components/ui/sidebar"
```

## License

MIT, from [cosscom/ui](https://github.com/cosscom/ui). See `../../LICENSE-coss-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
