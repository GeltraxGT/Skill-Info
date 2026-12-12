# Field (`field`)

Combine labels, controls, and help text to compose accessible form fields and grouped inputs.

- **Category:** Forms
- **Library:** shadcn-ui/ui (MIT)
- **Source:** https://github.com/shadcn-ui/ui/blob/c666d3cf934de461faf5ebfb24717cf06ab3bbd5/apps/v4/registry/new-york-v4/ui/field.tsx
- **Fetched:** 2026-12-12 at commit `c666d3cf934de461faf5ebfb24717cf06ab3bbd5`
- **npm dependencies:** `class-variance-authority`, `cn`
- **Imports from this library:** `@/registry/new-york-v4/ui/label`, `@/registry/new-york-v4/ui/separator`
- **Exports:** `Field`, `FieldLabel`, `FieldDescription`, `FieldError`, `FieldGroup`, `FieldLegend`, `FieldSeparator`, `FieldSet`, `FieldContent`, `FieldTitle`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add field
```

Or copy `field.tsx` from this folder into your project, install the npm dependencies above, and make sure the shared `cn` helper (`_shared/lib/utils.ts`, backed by the `cn` package) and any sibling components named in the imports resolve in your project.

## Usage

From the upstream example `examples/field-checkbox.tsx` ([source](https://github.com/shadcn-ui/ui/blob/c666d3cf934de461faf5ebfb24717cf06ab3bbd5/apps/v4/registry/new-york-v4/examples/field-checkbox.tsx)):

```tsx
import { Checkbox } from "@/registry/new-york-v4/ui/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/registry/new-york-v4/ui/field"

export default function FieldCheckbox() {
  return (
    <div className="w-full max-w-md">
      <FieldGroup>
        <FieldSet>
          <FieldLegend variant="label">
            Show these items on the desktop
          </FieldLegend>
          <FieldDescription>
            Select the items you want to show on the desktop.
          </FieldDescription>
          <FieldGroup className="gap-3">
            <Field orientation="horizontal">
              <Checkbox id="finder-pref-9k2-hard-disks-ljj" />
              <FieldLabel
                htmlFor="finder-pref-9k2-hard-disks-ljj"
                className="font-normal"
                defaultChecked
              >
                Hard disks
              </FieldLabel>
            </Field>
            <Field orientation="horizontal">
              <Checkbox id="finder-pref-9k2-external-disks-1yg" />
              <FieldLabel
                htmlFor="finder-pref-9k2-external-disks-1yg"
                className="font-normal"
              >
                External disks
              </FieldLabel>
            </Field>
            <Field orientation="horizontal">
              <Checkbox id="finder-pref-9k2-cds-dvds-fzt" />
```

12 upstream examples are in `examples/`: `field-checkbox.tsx`, `field-choice-card.tsx`, `field-demo.tsx`, `field-fieldset.tsx`, `field-group.tsx`, `field-input.tsx`, `field-radio.tsx`, `field-responsive.tsx`, `field-select.tsx`, `field-slider.tsx`, `field-switch.tsx`, `field-textarea.tsx`.

## License

MIT, from [shadcn-ui/ui](https://github.com/shadcn-ui/ui). See `../../LICENSE-shadcn-ui.md`. The `.tsx` file here is the exact upstream source; keep the license notice with it.
