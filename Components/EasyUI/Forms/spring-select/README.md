# SpringSelect

A select dropdown whose menu follows the trigger with a tiny spring. The chevron rotates a hair past 180° before settling, and the panel slides down with a subtle overshoot.

_Menu follows the trigger with a tiny spring_

- **Category:** Forms
- **Source:** https://easyui.site/components/spring-select
- **Registry:** https://easyui.site/r/spring-select.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/SpringSelect.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-03
- **Badges:** Origin Spring, Keyboard, Accessible, Light & Dark

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/spring-select
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/spring-select.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `spring-select.tsx` | `src/components/ui/SpringSelect.tsx` | `components/ui/spring-select.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Dropdown panel springs from the trigger with a subtle scale: 0.98 -> 1 overshoot
- Chevron rotates to 192° (slightly past 180°) and settles back via snappy spring
- Keyboard navigation: ArrowUp/Down to move, Enter to select, Escape to close
- Hover and active item highlight via tracked activeIndex state
- Selected item checkmark that follows selection through the spring motion
- Light/dark theme aware via CSS variables — works in both palettes

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `options` | `SpringSelectOption[]` | `[]` | Array of options with value, label, optional description, and disabled |
| `value` | `string` | `undefined` | Controlled value |
| `defaultValue` | `string` | `undefined` | Initial value (uncontrolled) |
| `placeholder` | `string` | `'Select…'` | Placeholder text when no value is selected |
| `onChange` | `(value: string) => void` | `undefined` | Called when a new value is selected |
| `label` | `string` | `undefined` | Visible label rendered above the trigger |
| `disabled` | `boolean` | `false` | Prevents interaction |
| `error` | `string` | `undefined` | Error message; presence triggers danger styling |

## Accessibility

- aria-haspopup / aria-expanded / aria-selected / aria-disabled on appropriate elements
- Full keyboard navigation with proper focus restoration to trigger on close
- Escape key dismisses the panel without changing the value
- Disabled state is conveyed to assistive tech

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { SpringSelect } from "@/components/ui/spring-select";

export function Demo() {
  return (
    <div className="max-w-sm">
      <SpringSelect
        label="Workspace"
        placeholder="Choose a workspace"
        defaultValue="design"
        options={[
          { value: "design", label: "Design Team", description: "12 members" },
          { value: "eng", label: "Engineering", description: "34 members" },
          { value: "ops", label: "Operations", description: "8 members" },
          { value: "labs", label: "R&D Labs", description: "5 members", disabled: true },
        ]}
      />
    </div>
  );
}
```
