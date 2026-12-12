# Navigation Menu (`navigation-menu`) — PanelUI Web

A site's top-level destinations in a bar, with panels that grow out of it for the destinations that hold more.

- **Category:** Navigation
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/navigation-menu/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `NavigationMenu`, `NavigationMenuActions`, `NavigationMenuActionsProps`, `NavigationMenuBrand`, `NavigationMenuBrandProps`, `NavigationMenuCard`, `NavigationMenuCardProps`, `NavigationMenuContent`, `NavigationMenuContentProps`, `NavigationMenuFooter`, `NavigationMenuFooterProps`, `NavigationMenuGroup`, `NavigationMenuGroupProps`, `NavigationMenuHint`, `NavigationMenuHintProps`, `NavigationMenuItem`, `NavigationMenuItemProps`, `NavigationMenuLink`, `NavigationMenuLinkProps`, `NavigationMenuList`, `NavigationMenuListProps`, `NavigationMenuOption`, `NavigationMenuOptionProps`, `NavigationMenuOptions`, `NavigationMenuOptionsProps`, `NavigationMenuPill`, `NavigationMenuPillProps`, `NavigationMenuPills`, `NavigationMenuPillsProps`, `NavigationMenuProfile`, `NavigationMenuProfileProps`, `NavigationMenuProps`, `NavigationMenuSeparator`, `NavigationMenuSeparatorProps`, `NavigationMenuSetting`, `NavigationMenuSettingProps`, `NavigationMenuStatus`, `NavigationMenuStatusProps`, `NavigationMenuTone`, `NavigationMenuTrigger`, `NavigationMenuTriggerProps`, `NavigationMenuValue`, `NavigationMenuValueProps`, `NavigationMenuVariant`, `navigationMenuVariants`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/navigation-menu
```

Or from npm as `panelui-web/navigation-menu`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Navigation Menu } from "@/components/panelui/navigation-menu"
```

```tsx
<NavigationMenu aria-label="Main">
  <NavigationMenu.List>
    <NavigationMenu.Item>
      <NavigationMenu.Link href="/docs" active>Docs</NavigationMenu.Link>
    </NavigationMenu.Item>
    <NavigationMenu.Item value="more">
      <NavigationMenu.Trigger>More</NavigationMenu.Trigger>
      <NavigationMenu.Content>
        <NavigationMenu.Card href="/install" tone="success" eyebrow="Start here">Install</NavigationMenu.Card>
        <NavigationMenu.Pills>
          <NavigationMenu.Pill href="https://github.com" external>GitHub</NavigationMenu.Pill>
        </NavigationMenu.Pills>
      </NavigationMenu.Content>
    </NavigationMenu.Item>
  </NavigationMenu.List>
</NavigationMenu>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
