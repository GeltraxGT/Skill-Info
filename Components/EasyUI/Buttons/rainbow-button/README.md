# Rainbow Button

A vibrant button featuring an animated chromatic rainbow gradient border, dynamic 3D surface reflections, and an ambient blurred rainbow underglow.

_Vibrant chromatic rainbow border button with animated glowing under-reflection_

- **Category:** Buttons (inferred; upstream meta has none)
- **Source:** https://easyui.site/components/rainbow-button
- **Registry:** https://easyui.site/r/rainbow-button.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/RainbowButton.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-20
- **Badges:** Button, Gradient, Interactive, New

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/rainbow-button
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/rainbow-button.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `rainbow-button.tsx` | `src/components/ui/RainbowButton.tsx` | `components/ui/rainbow-button.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: none
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Continuous seamless multi-stop chromatic rainbow border animation
- Ambient blurred rainbow underglow shadow reflecting beneath the button surface
- Customizable chromatic color variables (color1 through color5) with vivid defaults
- Zero external library requirements: native CSS animation and self-contained Slot component for asChild support
- Variants: default and outline, with sizes: default, sm, lg, and icon
- Fully accessible: keyboard focus ring, aria attributes pass-through, and prefers-reduced-motion support

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `variant` | `'default' \| 'outline'` | `'default'` | Visual presentation style of the button surface |
| `size` | `'default' \| 'sm' \| 'lg' \| 'icon'` | `'default'` | Button dimension scale and padding |
| `asChild` | `boolean` | `false` | Render as child component (e.g. Next.js Link or a tag) passing through props and styles |
| `glow` | `boolean` | `true` | Whether to show the ambient blurred rainbow glow drop-shadow beneath the button |
| `speed` | `number` | `3` | Rainbow animation cycle duration in seconds |
| `color1` | `string` | `'hsl(0 100% 63%)'` | First chromatic gradient stop (red/pink) |
| `color2` | `string` | `'hsl(270 100% 63%)'` | Second chromatic gradient stop (purple) |
| `color3` | `string` | `'hsl(210 100% 63%)'` | Third chromatic gradient stop (blue) |
| `color4` | `string` | `'hsl(195 100% 63%)'` | Fourth chromatic gradient stop (cyan) |
| `color5` | `string` | `'hsl(90 100% 63%)'` | Fifth chromatic gradient stop (green) |
| `className` | `string` | `` | Additional CSS classes |

## Accessibility

- Full keyboard focus state with visible focus-visible ring
- Supports standard button and anchor keyboard activation (Enter / Space)
- prefers-reduced-motion halts the infinite background animation automatically

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { RainbowButton } from "@/components/ui/rainbow-button";

export function RainbowButtonDemo() {
  return (
    <div className="flex flex-wrap items-center gap-4 p-8">
      <RainbowButton>
        Get Unlimited Access
      </RainbowButton>

      <RainbowButton variant="outline" size="sm">
        Explore Features
      </RainbowButton>
    </div>
  );
}
```
