# Alert (`alert`) — PanelUI Web

A message set into the page that stays until it is dealt with, as a card in a tray of its tone.

- **Category:** Feedback and status
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/alert/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `Alert`, `AlertActions`, `AlertActionsProps`, `AlertClose`, `AlertCloseProps`, `AlertDescription`, `AlertDescriptionProps`, `AlertDetails`, `AlertDetailsProps`, `AlertIcon`, `AlertIconProps`, `AlertItem`, `AlertItemProps`, `AlertProps`, `AlertTitle`, `AlertTitleProps`, `AlertTone`, `AlertVariant`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/alert
```

Or from npm as `panelui-web/alert`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Alert } from "@/components/panelui/alert"
```

```tsx
<Alert tone="warning">
  <Alert.Icon />
  <Alert.Title>Storage is 90% full</Alert.Title>
  <Alert.Description>Uploads stop at 50 GB.</Alert.Description>
  <Alert.Actions>
    <Button size="sm">Upgrade</Button>
  </Alert.Actions>
  <Alert.Close />
</Alert>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
