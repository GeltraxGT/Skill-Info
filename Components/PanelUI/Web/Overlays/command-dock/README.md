# Command Dock (`command-dock`) — PanelUI Web

A small button that opens into a field, with the answer arriving under it a row at a time.

- **Category:** Overlays
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/command-dock/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `CommandDock`, `CommandDockInput`, `CommandDockInputProps`, `CommandDockPanel`, `CommandDockPanelProps`, `CommandDockProps`, `CommandDockResults`, `CommandDockResultsProps`, `CommandDockRow`, `CommandDockRowMeta`, `CommandDockRowMetaProps`, `CommandDockRowProps`, `CommandDockRowTitle`, `CommandDockRowTitleProps`, `CommandDockStatus`, `CommandDockStatusProps`, `CommandDockTrigger`, `CommandDockTriggerProps`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/command-dock
```

Or from npm as `panelui-web/command-dock`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Command Dock } from "@/components/panelui/command-dock"
```

```tsx
<CommandDock onSubmit={find} busy={busy}>
  <CommandDock.Trigger>Search the notes</CommandDock.Trigger>
  <CommandDock.Panel>
    <CommandDock.Input placeholder="Try: pricing" />
    <CommandDock.Results>
      {found.map((note) => (
        <CommandDock.Row key={note.id}>
          <CommandDock.RowTitle>{note.title}</CommandDock.RowTitle>
          <CommandDock.RowMeta>{note.where}</CommandDock.RowMeta>
        </CommandDock.Row>
      ))}
    </CommandDock.Results>
  </CommandDock.Panel>
</CommandDock>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
