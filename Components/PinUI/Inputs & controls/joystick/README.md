# Joystick

A pixel-art arcade stick you can grab, push to the gate and let snap back.

- **Type:** component
- **Category:** Inputs & controls
- **Source:** https://pinui.xyz/components/joystick
- **Registry:** https://www.pinui.xyz/r/joystick.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/joystick.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `Joystick.tsx` | `components/pinui/Joystick.tsx` | `components/pinui/Joystick.tsx` |
| `joystick.css` | `components/pinui/joystick.css` | `components/pinui/joystick.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { Joystick } from "@/components/pinui/Joystick";

export default function JoystickDemo() {
  return <Joystick />;
}
```
