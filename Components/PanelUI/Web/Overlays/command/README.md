# Command (`command`) — PanelUI Web

A launcher: type to find a page, an app or an action, and run it with Enter.

- **Category:** Overlays
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/command/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** `../spinner`
- **Exports:** `Command`, `CommandDialog`, `CommandDialogProps`, `CommandEmpty`, `CommandEmptyProps`, `CommandFooter`, `CommandFooterAction`, `CommandFooterActionProps`, `CommandFooterButton`, `CommandFooterButtonProps`, `CommandFooterDivider`, `CommandFooterProps`, `CommandGroup`, `CommandGroupProps`, `CommandInput`, `CommandInputAction`, `CommandInputActionProps`, `CommandInputProps`, `CommandItem`, `CommandItemProps`, `CommandKeys`, `CommandKeysProps`, `CommandList`, `CommandListProps`, `CommandLoading`, `CommandLoadingProps`, `CommandProps`, `CommandSeparator`, `CommandSeparatorProps`, `CommandVariant`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/command
```

Or from npm as `panelui-web/command`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Command } from "@/components/panelui/command"
```

```tsx
<Command.Dialog hotkey="mod+k">
  <Command>
    <Command.Input placeholder="Search for pages and actions…" />
    <Command.List>
      <Command.Group heading="Pages">
        <Command.Item icon={<BookIcon />} kind="Guide" onSelect={() => go('/docs')}>
          Documentation
        </Command.Item>
      </Command.Group>
      <Command.Empty />
    </Command.List>
    <Command.Footer>
      <Command.FooterAction keys={['↵']}>Open</Command.FooterAction>
    </Command.Footer>
  </Command>
</Command.Dialog>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
