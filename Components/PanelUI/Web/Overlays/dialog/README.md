# Dialog (`dialog`) — PanelUI Web

A task done in a panel over the page, with its buttons in the band beneath it.

- **Category:** Overlays
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/dialog/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `Dialog`, `DialogBody`, `DialogBodyProps`, `DialogClose`, `DialogCloseProps`, `DialogContent`, `DialogContentProps`, `DialogDescription`, `DialogDescriptionProps`, `DialogFooter`, `DialogFooterProps`, `DialogHeader`, `DialogHeaderProps`, `DialogList`, `DialogListGroup`, `DialogListGroupProps`, `DialogListItem`, `DialogListItemProps`, `DialogListProps`, `DialogProps`, `DialogTitle`, `DialogTitleProps`, `DialogTrigger`, `DialogTriggerProps`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/dialog
```

Or from npm as `panelui-web/dialog`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Dialog } from "@/components/panelui/dialog"
```

```tsx
<Dialog>
  <Dialog.Trigger render={<Button />}>Rename board</Dialog.Trigger>
  <Dialog.Content size="sm">
    <Dialog.Header title="Rename board" description="Everyone on the board sees the new name." />
    <Dialog.Body>
      <Input defaultValue="Spring launch" aria-label="Name" />
    </Dialog.Body>
    <Dialog.Footer>
      <Dialog.Close render={<Button variant="secondary" />}>Cancel</Dialog.Close>
      <Button>Save</Button>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
