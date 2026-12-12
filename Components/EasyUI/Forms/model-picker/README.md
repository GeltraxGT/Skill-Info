# Model Picker

A searchable AI model selector that adapts from a desktop popover to a mobile bottom sheet.

_A responsive, keyboard-friendly AI model selector_

- **Category:** Forms
- **Source:** https://easyui.site/components/model-picker
- **Registry:** https://easyui.site/r/model-picker.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/ModelPicker.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-11-23
- **Badges:** Accessible, Responsive, Framer Motion

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/model-picker
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/model-picker.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `model-picker.tsx` | `src/components/ui/ModelPicker.tsx` | `components/ui/model-picker.tsx` | registry:ui |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Desktop popover and mobile bottom sheet layouts
- Provider grouping, model search, tags, and capability indicators
- Keyboard navigation, focus management, and screen-reader announcements
- Controlled and uncontrolled selection modes
- Honors reduced-motion preferences

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `models` | `AIModel[]` | `` | Models to display, optionally grouped by provider. |
| `value` | `string` | `` | Selected model ID for controlled usage. |
| `defaultValue` | `string` | `` | Initial model ID for uncontrolled usage. |
| `onChange` | `(id: string, model: AIModel) => void` | `` | Called when a model is selected. |
| `variant` | `"pill" \| "field"` | `"pill"` | Compact composer chip or full-width labeled field. |
| `searchable` | `boolean \| "auto"` | `"auto"` | Whether to show search; auto enables it for more than six models. |
| `footer` | `ReactNode` | `` | Optional content displayed beneath the model list. |
| `disabled` | `boolean` | `false` | Disables opening the picker. |

## Accessibility

- Supports arrow keys, Home, End, Enter, Escape, and type-to-select.
- Returns focus to the trigger after closing and keeps keyboard focus inside the open dialog.
- Exposes listbox, option, dialog, and live status semantics.
- Honors reduced-motion preferences.

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { ModelPicker, type AIModel } from "@/components/ui/ModelPicker";

const models: AIModel[] = [
  { id: "claude", name: "Claude", speed: 3, intelligence: 5 },
  { id: "claude-haiku", name: "Claude Haiku", speed: 5, intelligence: 2 },
  { id: "gemini-pro", name: "Gemini Pro", speed: 4, intelligence: 5 },
  { id: "gemini-flash", name: "Gemini Flash", speed: 5, intelligence: 3 },
  { id: "gpt", name: "GPT", speed: 3, intelligence: 5 },
  { id: "gpt-mini", name: "GPT Mini", speed: 5, intelligence: 2 },
];

export function Demo() {
  return <ModelPicker models={models} defaultValue="gpt" />;
}
```
