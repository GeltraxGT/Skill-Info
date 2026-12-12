# Nav Rail (`nav-rail`) — PanelUI Web

A collapsible sidebar of destinations that keeps one active pill sliding between rows, and folds to a column of icons with tooltips.

- **Category:** Navigation
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/nav-rail/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** `../sheet`, `./rail`
- **Exports:** `NavRail`, `NavRailBadge`, `NavRailBadgeProps`, `NavRailBrand`, `NavRailBrandProps`, `NavRailCollapsible`, `NavRailContent`, `NavRailContentProps`, `NavRailContextValue`, `NavRailFooter`, `NavRailFooterProps`, `NavRailGroup`, `NavRailGroupProps`, `NavRailHeader`, `NavRailHeaderProps`, `NavRailInset`, `NavRailInsetProps`, `NavRailItem`, `NavRailItemProps`, `NavRailProps`, `NavRailProvider`, `NavRailProviderProps`, `NavRailRail`, `NavRailRailProps`, `NavRailSeparator`, `NavRailSeparatorProps`, `NavRailSide`, `NavRailSub`, `NavRailSubProps`, `NavRailTrigger`, `NavRailTriggerProps`, `NavRailVariant`, `navRailVariants`, `useNavRail`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/nav-rail
```

Or from npm as `panelui-web/nav-rail`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Nav Rail } from "@/components/panelui/nav-rail"
```

```tsx
<NavRail.Provider defaultCollapsed={false} shortcutKey="b" storageKey="studio-rail">
  <div className="flex min-h-svh">
    <NavRail aria-label="Main">
      <NavRail.Header>
        <NavRail.Brand icon={<LayersIcon />}>Meridian</NavRail.Brand>
        <NavRail.Trigger />
      </NavRail.Header>

      <NavRail.Content>
        <NavRail.Group label="Workspace">
          <NavRail.Item href="/" active icon={<HomeIcon />}>
            Overview
          </NavRail.Item>
          <NavRail.Item href="/inbox" icon={<InboxIcon />}>
            Inbox <NavRail.Badge>12</NavRail.Badge>
          </NavRail.Item>
        </NavRail.Group>
      </NavRail.Content>

      <NavRail.Footer>
        <NavRail.Item href="/settings" icon={<SettingsIcon />}>
          Settings
        </NavRail.Item>
      </NavRail.Footer>

      <NavRail.Rail />
    </NavRail>

    <NavRail.Inset>
      <header className="flex items-center gap-2 border-b p-3">
        <NavRail.Trigger />
        <span>Meridian</span>
      </header>
      <main className="min-h-0 flex-1 overflow-y-auto p-5">{children}</main>
    </NavRail.Inset>
  </div>
</NavRail.Provider>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
