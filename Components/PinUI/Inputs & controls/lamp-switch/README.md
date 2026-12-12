# Lamp Switch

A hanging ceramic lamp that swings on a cord and toggles with a liquid switch.

- **Type:** component
- **Category:** Inputs & controls
- **Source:** https://pinui.xyz/components/lamp-switch
- **Registry:** https://www.pinui.xyz/r/lamp-switch.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/lamp-switch.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `LampSwitch.tsx` | `components/pinui/LampSwitch.tsx` | `components/pinui/LampSwitch.tsx` |
| `lamp-switch.css` | `components/pinui/lamp-switch.css` | `components/pinui/lamp-switch.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { LampSwitch } from "@/components/pinui/LampSwitch";

export default function LampSwitchDemo() {
  return <LampSwitch />;
}
```
