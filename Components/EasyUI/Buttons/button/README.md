# Button

A versatile, production-ready button system with 8 visual variants, 4 sizes, loading spinner states, icon slots, and spring tap feedback.

_Multi-variant button system with tactile physics_

- **Category:** Buttons
- **Source:** https://easyui.site/components/button
- **Registry:** https://easyui.site/r/button.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/Button.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-19
- **Badges:** Multi-variant, Spring Tap, Micro-interactions, Accessible

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/button
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/button.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `button.tsx` | `src/components/ui/Button.tsx` | `components/ui/button.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- 8 visual variants: Primary, Secondary, Outline, Ghost, Destructive, Success, Link, Gradient
- 4 size dimensions: Small (sm), Medium (md), Large (lg), and square Icon
- Spring tap micro-interaction (whileTap 0.97) via Framer Motion
- Accessible loading state with integrated monochrome spinner & aria-busy
- Left and right icon slots with automatic sizing and gap alignment
- Full width layout support (fullWidth)
- Strictly adheres to EasyUI monochrome dark palette and sky focus ring

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `'primary' \| 'secondary' \| 'outline' \| 'ghost' \| 'destructive' \| 'success' \| 'link' \| 'gradient'` | `'primary'` | Visual presentation style |
| `size` | `'sm' \| 'md' \| 'lg' \| 'icon'` | `'md'` | Dimensions and typography scale |
| `isLoading` | `boolean` | `false` | Displays an animated spinner and disables user interaction |
| `loadingText` | `string` | `undefined` | Optional text displayed alongside the loading spinner |
| `leftIcon` | `React.ReactNode` | `undefined` | Icon element placed before children |
| `rightIcon` | `React.ReactNode` | `undefined` | Icon element placed after children |
| `fullWidth` | `boolean` | `false` | Stretches button to 100% width of parent container |
| `disabled` | `boolean` | `false` | Prevents interaction and applies 30% disabled opacity |

## Accessibility

- Native <button> semantics with explicit type="button" default
- Standard focus-ring outline with Sky-400 accent on keyboard :focus-visible
- Proper aria-busy and disabled accessibility states
- Respects prefers-reduced-motion media query

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight } from "lucide-react";

export function Demo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary" leftIcon={<Sparkles className="w-4 h-4" />}>
        Get Started
      </Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
    </div>
  );
}
```
