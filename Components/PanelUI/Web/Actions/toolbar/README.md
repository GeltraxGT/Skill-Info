# Toolbar (`toolbar`) — PanelUI Web

A strip of tools and actions for an editor, with one tool chosen at a time.

- **Category:** Actions
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/toolbar/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `Toolbar`, `ToolbarButton`, `ToolbarButtonProps`, `ToolbarCaret`, `ToolbarCaretProps`, `ToolbarField`, `ToolbarFieldProps`, `ToolbarGroup`, `ToolbarGroupProps`, `ToolbarHandle`, `ToolbarHandleProps`, `ToolbarLive`, `ToolbarLiveProps`, `ToolbarMeter`, `ToolbarMeterProps`, `ToolbarProps`, `ToolbarSeparator`, `ToolbarSeparatorProps`, `ToolbarSize`, `ToolbarText`, `ToolbarTextProps`, `ToolbarToggle`, `ToolbarToggleProps`, `ToolbarTool`, `ToolbarToolProps`, `ToolbarVariant`, `ToolbarView`, `ToolbarViewProps`, `ToolbarViews`, `ToolbarViewsProps`, `toolbarVariants`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/toolbar
```

Or from npm as `panelui-web/toolbar`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Toolbar } from "@/components/panelui/toolbar"
```

```tsx
<Toolbar>
  <Toolbar.Group defaultValue="select" aria-label="Tools">
    <Toolbar.Tool value="select" label="Select" shortcut="V">
      <MousePointer2Icon />
    </Toolbar.Tool>
    <Toolbar.Tool value="pen" label="Pen" shortcut="P">
      <PenToolIcon />
    </Toolbar.Tool>
  </Toolbar.Group>
  <Toolbar.Separator />
  <Toolbar.Button label="Undo" shortcut="⌘Z" onClick={undo}>
    <Undo2Icon />
  </Toolbar.Button>
</Toolbar>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
