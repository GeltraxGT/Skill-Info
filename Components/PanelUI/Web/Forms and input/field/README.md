# Field (`field`) — PanelUI Web

A form control with its label, a line of help and its error, wired to each other.

- **Category:** Forms and input
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/field/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** `../label`
- **Exports:** `Field`, `FieldDescription`, `FieldDescriptionProps`, `FieldError`, `FieldErrorProps`, `FieldLabel`, `FieldLabelProps`, `FieldProps`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/field
```

Or from npm as `panelui-web/field`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Field } from "@/components/panelui/field"
```

```tsx
<Field name="email">
  <Field.Label>Work email</Field.Label>
  <Input type="email" required />
  <Field.Description>We send the receipt here.</Field.Description>
  <Field.Error match="valueMissing">Enter an email address.</Field.Error>
</Field>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
