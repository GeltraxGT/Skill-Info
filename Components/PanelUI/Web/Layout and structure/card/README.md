# Card (`card`) — PanelUI Web

A surface that holds one thing, with a heading, an action beside it and a footer.

- **Category:** Layout and structure
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/card/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `Card`, `CardAction`, `CardActionProps`, `CardContent`, `CardContentProps`, `CardDescription`, `CardDescriptionProps`, `CardFooter`, `CardFooterProps`, `CardHeader`, `CardHeaderProps`, `CardMeta`, `CardMetaProps`, `CardProps`, `CardTitle`, `CardTitleProps`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/card
```

Or from npm as `panelui-web/card`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Card } from "@/components/panelui/card"
```

```tsx
<Card>
  <Card.Header>
    <Card.Title>Create a workspace</Card.Title>
    <Card.Description>Start on the free plan and invite your team later.</Card.Description>
    <Card.Action>
      <Button variant="link">Sign in</Button>
    </Card.Action>
  </Card.Header>
  <Card.Content>
    <Field>
      <FieldLabel>Work email</FieldLabel>
      <Input type="email" />
    </Field>
  </Card.Content>
  <Card.Footer variant="panel">
    <Button>Create workspace</Button>
  </Card.Footer>
</Card>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
