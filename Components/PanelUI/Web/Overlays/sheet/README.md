# Sheet (`sheet`) — PanelUI Web

A panel that rises from an edge of the screen, floating clear of it, and leaves with a swipe.

- **Category:** Overlays
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/sheet/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `Sheet`, `SheetBody`, `SheetBodyProps`, `SheetClose`, `SheetCloseProps`, `SheetContent`, `SheetContentProps`, `SheetDescription`, `SheetDescriptionProps`, `SheetFooter`, `SheetFooterProps`, `SheetHeader`, `SheetHeaderProps`, `SheetNext`, `SheetNextProps`, `SheetProps`, `SheetSide`, `SheetSlide`, `SheetSlideProps`, `SheetSlides`, `SheetSlidesProps`, `SheetStage`, `SheetStageProps`, `SheetTitle`, `SheetTitleProps`, `SheetTrigger`, `SheetTriggerProps`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/sheet
```

Or from npm as `panelui-web/sheet`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Sheet } from "@/components/panelui/sheet"
```

```tsx
<Sheet>
  <Sheet.Trigger render={<Button />}>Edit profile</Sheet.Trigger>
  <Sheet.Content>
    <Sheet.Header title="Edit profile" description="Shown on your public page." />
    <Sheet.Body>
      <Field>
        <FieldLabel>Name</FieldLabel>
        <Input defaultValue="Noor Haddad" />
      </Field>
    </Sheet.Body>
    <Sheet.Footer>
      <Sheet.Close render={<Button />}>Save changes</Sheet.Close>
      <Sheet.Close render={<Button variant="ghost" />}>Cancel</Sheet.Close>
    </Sheet.Footer>
  </Sheet.Content>
</Sheet>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
