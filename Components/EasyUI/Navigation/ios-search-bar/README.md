# iOS-style Search Bar

A minimalist search pill that smoothly expands on focus and reveals quick-clear controls with spring animation.

_Spring expanding search pill & tactile clear button_

- **Category:** Navigation
- **Source:** https://easyui.site/components/ios-search-bar
- **Registry:** https://easyui.site/r/ios-search-bar.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/IOSSearchBar.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-24
- **Badges:** Framer Motion, Spring Physics, Search, Accessible

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/ios-search-bar
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/ios-search-bar.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `ios-search-bar.tsx` | `src/components/ui/IOSSearchBar.tsx` | `components/ui/ios-search-bar.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Smooth spring width expansion on input focus and auto-collapse on blur
- Conditional quick-clear button with spring scale entrance and exit
- Built-in keyboard hotkey indicator (⌘K) and Escape key blur support
- Semantic search input type with full WCAG AA accessibility

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | `` | Current search query string |
| `onChange` | `(value: string) => void` | `` | Input change handler |
| `onSubmit` | `(value: string) => void` | `undefined` | Fired when Enter is pressed |
| `onClear` | `() => void` | `undefined` | Callback when clear button is clicked |
| `placeholder` | `string` | `'Search...'` | Placeholder label |
| `collapsedWidth` | `number \| string` | `'220px'` | Width before focus |
| `expandedWidth` | `number \| string` | `'340px'` | Width after focus |

## Accessibility

- Standard <input type="search"> with clear descriptive aria-label
- Interactive clear button with accessible aria-label="Clear search"
- Supports Escape key to blur and Enter key to submit

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { useState } from "react";
import { IOSSearchBar } from "@/components/ui/ios-search-bar";

export function Demo() {
  const [query, setQuery] = useState("");

  return (
    <IOSSearchBar
      value={query}
      onChange={setQuery}
      placeholder="Search documentation..."
      onSubmit={(q) => console.log("Searching:", q)}
    />
  );
}
```
