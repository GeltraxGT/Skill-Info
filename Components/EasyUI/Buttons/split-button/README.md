# Split Button

A primary action fused with a chevron trigger that reveals related actions in a spring-timed dropdown, sharing a single pill silhouette.

_A primary action with a chevron trigger for related actions._

- **Category:** Buttons
- **Source:** https://easyui.site/components/split-button
- **Registry:** https://easyui.site/r/split-button.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/SplitButton.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-16
- **Badges:** Framer Motion, Floating UI

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/split-button
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/split-button.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `split-button.tsx` | `src/components/ui/SplitButton.tsx` | `components/ui/split-button.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Primary action and chevron trigger share a single rounded pill silhouette
- Chevron rotates with a snappy spring on open/close
- Menu flips above the trigger when there is not enough room below
- Supports primary and secondary visual variants
- Closes on outside click and on Escape

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` | `` | Label for the primary (left) action |
| `onClick` | `() => void` | `` | Called when the primary action is pressed |
| `options` | `SplitButtonOption[]` | `` | Dropdown options revealed by the chevron trigger |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Padding and text size |
| `variant` | `'primary' \| 'secondary'` | `'primary'` | Visual style of both halves of the control |
| `disabled` | `boolean` | `false` | Disables the entire control |

## Accessibility

- Chevron trigger uses aria-haspopup="menu" and aria-expanded to announce state
- Dropdown uses role="menu" with role="menuitem" items
- Arrow Up/Down, Home, and End move roving focus between enabled items
- Enter/Space selects the active item, Escape closes and returns focus to the trigger
- Tab closes the menu without trapping focus
- Respects prefers-reduced-motion by collapsing spring transitions to instant

## Example

Upstream `usageCode` from the component's meta file:

```tsx
<SplitButton
  label="Deploy"
  onClick={handleDeploy}
  options={[
    { value: 'preview', label: 'Deploy preview', onSelect: handlePreview },
    { value: 'rollback', label: 'Rollback', onSelect: handleRollback },
  ]}
/>
```
