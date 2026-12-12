# Thermal Dial

A thermal dial that undulates with heat and rolls through the seasons.

- **Type:** component
- **Category:** Cards & widgets
- **Source:** https://pinui.xyz/components/thermal-dial
- **Registry:** https://www.pinui.xyz/r/thermal-dial.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/thermal-dial.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `ThermalDial.tsx` | `components/pinui/ThermalDial.tsx` | `components/pinui/ThermalDial.tsx` |
| `thermal-dial.css` | `components/pinui/thermal-dial.css` | `components/pinui/thermal-dial.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { ThermalDial } from "@/components/pinui/ThermalDial";

export default function ThermalDialDemo() {
  return <ThermalDial />;
}
```
