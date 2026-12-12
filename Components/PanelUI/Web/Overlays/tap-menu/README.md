# Tap Menu (`tap-menu`) — PanelUI Web

A button that opens a few actions as cards over a blurred screen.

- **Category:** Overlays
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/tap-menu/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `TapMenu`, `TapMenuContent`, `TapMenuContentProps`, `TapMenuHeading`, `TapMenuHeadingProps`, `TapMenuItem`, `TapMenuItemProps`, `TapMenuProps`, `TapMenuTrigger`, `TapMenuTriggerProps`, `TapMenuVariant`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/tap-menu
```

Or from npm as `panelui-web/tap-menu`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Tap Menu } from "@/components/panelui/tap-menu"
```

```tsx
<TapMenu>
  <TapMenu.Trigger aria-label="Create" />
  <TapMenu.Content>
    <TapMenu.Item icon={<CalendarPlusIcon />} onClick={book}>
      Book a session
    </TapMenu.Item>
    <TapMenu.Item icon={<FileTextIcon />} onClick={quote}>
      Send a quote
    </TapMenu.Item>
  </TapMenu.Content>
</TapMenu>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
