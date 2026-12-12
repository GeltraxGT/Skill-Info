# Combobox

A searchable select where one highlight glides between options as you move (keyboard or mouse), the match underlines as you type, and the check pops in on selection.

_Gliding highlight & type-to-match underline_

- **Category:** Forms
- **Source:** https://easyui.site/components/combobox
- **Registry:** https://easyui.site/r/combobox.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/combobox.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-10-11
- **Badges:** Layout Springs, Keyboard Friendly, Searchable, Light & Dark

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/combobox
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/combobox.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `combobox.tsx` | `src/components/ui/combobox.tsx` | `components/ui/combobox.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Single measured highlight glides to the active row and survives scrolling
- Fuzzy-free substring search across labels, descriptions, and keywords with match underline
- Descriptions, icons, and disabled options supported
- Arrow/Home/End/Enter/Esc keys wired; opens upward when there is no room below
- ARIA combobox/listbox with aria-activedescendant wired end to end

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `options` | `ComboboxOption[]` | `undefined` | Options with value, label, description, icon, keywords, disabled |
| `value` | `string \| null` | `undefined` | Controlled selected value |
| `defaultValue` | `string \| null` | `null` | Initial value (uncontrolled) |
| `onValueChange` | `(value: string \| null) => void` | `undefined` | Selection change callback |
| `placeholder` | `string` | `'Select…'` | Trigger placeholder |
| `searchPlaceholder` | `string` | `'Search…'` | Search input placeholder |
| `emptyText` | `string` | `'No results.'` | Empty state message |
| `align` | `'start' \| 'end'` | `'start'` | Popover alignment |
| `disabled` | `boolean` | `false` | Disables the trigger |
| `className` | `string` | `undefined` | Additional class for the wrapper (set width, e.g. w-72) |
| `aria-label` | `string` | `placeholder` | Accessible name for the combobox |

## Accessibility

- role="combobox" trigger + role="listbox" with role="option" children
- aria-activedescendant tracks the highlighted option; aria-disabled on disabled options
- Full keyboard support: ArrowDown/Up, Home/End, Enter selects, Escape closes and restores focus

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { Combobox, type ComboboxOption } from "@/components/ui/combobox";

const frameworks: ComboboxOption[] = [
  { value: "next", label: "Next.js", description: "React framework" },
  { value: "remix", label: "Remix", description: "Web standards" },
  { value: "astro", label: "Astro", description: "Content sites", keywords: ["islands"] },
  { value: "vite", label: "Vite", disabled: true },
];

const [fw, setFw] = React.useState<string | null>("next");

<Combobox options={frameworks} value={fw} onValueChange={setFw} placeholder="Framework" />
```
