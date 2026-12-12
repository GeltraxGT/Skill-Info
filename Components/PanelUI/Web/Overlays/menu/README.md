# Menu (`menu`) — PanelUI Web

A list of actions that opens from a button, with shortcuts, checks and submenus.

- **Category:** Overlays
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/menu/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `Menu`, `MenuBadge`, `MenuBadgeProps`, `MenuCheckboxItem`, `MenuCheckboxItemProps`, `MenuContent`, `MenuContentProps`, `MenuDescription`, `MenuDescriptionProps`, `MenuGroup`, `MenuGroupLabel`, `MenuGroupLabelProps`, `MenuGroupProps`, `MenuItem`, `MenuItemProps`, `MenuProps`, `MenuRadioGroup`, `MenuRadioGroupProps`, `MenuRadioItem`, `MenuRadioItemProps`, `MenuSeparator`, `MenuSeparatorProps`, `MenuShortcut`, `MenuShortcutProps`, `MenuSub`, `MenuSubContent`, `MenuSubContentProps`, `MenuSubProps`, `MenuSubTrigger`, `MenuSubTriggerProps`, `MenuTrigger`, `MenuTriggerProps`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/menu
```

Or from npm as `panelui-web/menu`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Menu } from "@/components/panelui/menu"
```

```tsx
<Menu>
  <Menu.Trigger render={<Button variant="outline" />}>Document</Menu.Trigger>
  <Menu.Content>
    <Menu.Item onClick={rename}>
      <PencilIcon />
      Rename
      <Menu.Shortcut>⌘R</Menu.Shortcut>
    </Menu.Item>
    <Menu.Separator />
    <Menu.Item variant="destructive">Delete</Menu.Item>
  </Menu.Content>
</Menu>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
