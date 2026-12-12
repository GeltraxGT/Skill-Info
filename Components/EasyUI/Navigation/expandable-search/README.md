# Expandable Search

A compact search pill that smoothly widens on focus with shortcut hint pills and clear button.

_Compact spring width morphing search input_

- **Category:** Navigation
- **Source:** https://easyui.site/components/expandable-search
- **Registry:** https://easyui.site/r/expandable-search.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/ExpandableSearch.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-02
- **Badges:** Spring Expansion, Shortcuts, Compact

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/expandable-search
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/expandable-search.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `expandable-search.tsx` | `src/components/ui/ExpandableSearch.tsx` | `components/ui/expandable-search.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Spring physics width expansion
- Shortcut badge hint
- Instant clear button on input

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `placeholder` | `string` | `'Search...'` | Input placeholder text |
| `onSearch` | `(query: string) => void` | `undefined` | Search query callback |

## Accessibility

- Accessible search input role
- Clear button accessible label

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { ExpandableSearch } from "@/components/ui/expandable-search";

export function Demo() {
  return <ExpandableSearch onSearch={(q) => console.log(q)} />;
}
```
