# Model Picker (`model-picker`) — PanelUI Web

A select for the model a message goes to, searched by name, filtered by provider and starred.

- **Category:** AI components
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/model-picker/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** `../tooltip`, `../usage`
- **Exports:** `ModelPicker`, `ModelPickerContent`, `ModelPickerContentProps`, `ModelPickerEffort`, `ModelPickerEffortLevel`, `ModelPickerEffortProps`, `ModelPickerFooter`, `ModelPickerFooterProps`, `ModelPickerItem`, `ModelPickerItemUsage`, `ModelPickerProps`, `ModelPickerProvider`, `ModelPickerTrigger`, `ModelPickerTriggerProps`, `ModelPickerVariant`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/model-picker
```

Or from npm as `panelui-web/model-picker`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Model Picker } from "@/components/panelui/model-picker"
```

```tsx
const providers = [
  { value: 'anthropic', label: 'Anthropic', icon: <ClaudeMark /> },
  { value: 'openai', label: 'OpenAI', icon: <OpenAIMark /> },
]

const models = [
  { value: 'claude-sonnet-5.5', label: 'Claude Sonnet 5.5', provider: 'anthropic' },
  { value: 'gpt-5.5', label: 'GPT-5.5', provider: 'openai' },
]

<ModelPicker items={models} providers={providers} defaultValue="claude-sonnet-5.5" hotkey="alt+m">
  <ModelPicker.Trigger />
  <ModelPicker.Content />
</ModelPicker>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
