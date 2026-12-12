# Alert Dialog (`alert-dialog`) — PanelUI Web

A question that must be answered before the page can be used again, with the answers side by side under it.

- **Category:** Overlays
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/alert-dialog/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** `../button`
- **Exports:** `AlertDialog`, `AlertDialogAction`, `AlertDialogActionProps`, `AlertDialogCancel`, `AlertDialogCancelProps`, `AlertDialogContent`, `AlertDialogContentProps`, `AlertDialogDescription`, `AlertDialogDescriptionProps`, `AlertDialogFooter`, `AlertDialogFooterProps`, `AlertDialogMedia`, `AlertDialogMediaProps`, `AlertDialogProps`, `AlertDialogTitle`, `AlertDialogTitleProps`, `AlertDialogTone`, `AlertDialogTrigger`, `AlertDialogTriggerProps`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/alert-dialog
```

Or from npm as `panelui-web/alert-dialog`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Alert Dialog } from "@/components/panelui/alert-dialog"
```

```tsx
<AlertDialog>
  <AlertDialog.Trigger render={<Button variant="destructive" />}>Delete project</AlertDialog.Trigger>
  <AlertDialog.Content tone="destructive">
    <AlertDialog.Title>Delete Orchard?</AlertDialog.Title>
    <AlertDialog.Description>Its 14 boards go with it.</AlertDialog.Description>
    <AlertDialog.Footer>
      <AlertDialog.Cancel />
      <AlertDialog.Action onClick={remove}>Delete project</AlertDialog.Action>
    </AlertDialog.Footer>
  </AlertDialog.Content>
</AlertDialog>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
