# Theme Switch

A theme toggle that rains, drips or sets off fireworks to change the theme.

- **Type:** component
- **Category:** Inputs & controls
- **Source:** https://pinui.xyz/components/theme-switch
- **Registry:** https://www.pinui.xyz/r/theme-switch.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/theme-switch.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `ThemeSwitch.tsx` | `components/pinui/ThemeSwitch.tsx` | `components/pinui/ThemeSwitch.tsx` |
| `theme-switch-engine.ts` | `components/pinui/theme-switch-engine.ts` | `components/pinui/theme-switch-engine.ts` |
| `theme-switch.css` | `components/pinui/theme-switch.css` | `components/pinui/theme-switch.css` |

## Dependencies

- npm: none
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { ThemeSwitch } from "@/components/pinui/ThemeSwitch";

export default function ThemeSwitchDemo() {
  return <ThemeSwitch />;
}
```
