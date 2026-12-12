# Radio Group (`radio-group`) — PanelUI Web

One choice from a short list, with every option visible and the arrow keys moving between them.

- **Category:** Forms and input
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/radio-group/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `Radio`, `RadioCard`, `RadioCardAppearance`, `RadioCardProps`, `RadioColor`, `RadioGroup`, `RadioGroupCard`, `RadioGroupCardAside`, `RadioGroupCardBody`, `RadioGroupCardDescription`, `RadioGroupCardTitle`, `RadioGroupItem`, `RadioGroupProps`, `RadioProps`, `RadioSize`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/radio-group
```

Or from npm as `panelui-web/radio-group`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Radio Group } from "@/components/panelui/radio-group"
```

```tsx
<RadioGroup defaultValue="standard" aria-label="Delivery">
  <Label>
    <Radio value="standard" />
    <Label.Text>Standard</Label.Text>
  </Label>
  <Label>
    <Radio value="express" />
    <Label.Text>Express</Label.Text>
  </Label>
</RadioGroup>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
