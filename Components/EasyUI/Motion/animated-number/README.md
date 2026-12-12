# Animated Number Morph

An Apple-grade smooth rolling digit counter that independently morphs individual numerical columns with physics-based springs, locale commas, currencies, and compact notation.

_Independent column digit rolling physics for metrics and financial dashboards_

- **Category:** Motion
- **Source:** https://easyui.site/components/animated-number
- **Registry:** https://easyui.site/r/animated-number.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/AnimatedNumber.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-21
- **Badges:** Metrics, Motion Physics, Typography

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/animated-number
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/animated-number.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `animated-number.tsx` | `src/components/ui/AnimatedNumber.tsx` | `components/ui/animated-number.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Independent digit column spring animation preventing layout jitter
- Automatic thousand grouping (e.g. 12,450) and fixed decimal formatting
- Compact notation support for large values (1.2M, 45K)
- Configurable prefixes, suffixes, and spring stiffness parameters
- Full accessibility with aria-label text narration

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `number` | `0` | The numeric target value to morph towards |
| `decimals` | `number` | `0` | Number of decimal places to preserve |
| `prefix` | `string` | `''` | Text or currency prepended to number (e.g. "$") |
| `suffix` | `string` | `''` | Text or unit appended to number (e.g. "%", "ms") |
| `useGrouping` | `boolean` | `true` | Formats with comma separators |
| `compact` | `boolean` | `false` | Formats using compact abbreviations (K, M, B) |
| `stiffness` | `number` | `170` | Spring transition stiffness |
| `damping` | `number` | `22` | Spring transition damping |

## Accessibility

- Screen readers read the complete rendered string via aria-label attribute
- Bypasses motion if user has reduced-motion preference enabled

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { AnimatedNumber } from "@/components/ui/animated-number";

export function Demo() {
  const [revenue, setRevenue] = useState(12450);

  return (
    <div className="text-3xl font-bold">
      <AnimatedNumber value={revenue} prefix="$" useGrouping />
    </div>
  );
}
```
