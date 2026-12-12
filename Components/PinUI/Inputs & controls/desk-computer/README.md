# Desk Computer

A late-90s desk computer in true isometric that you can actually use.

- **Type:** component
- **Category:** Inputs & controls
- **Source:** https://pinui.xyz/components/desk-computer
- **Registry:** https://www.pinui.xyz/r/desk-computer.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/desk-computer.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `DeskComputer.tsx` | `components/pinui/DeskComputer.tsx` | `components/pinui/DeskComputer.tsx` |
| `desk-computer-engine.ts` | `components/pinui/desk-computer-engine.ts` | `components/pinui/desk-computer-engine.ts` |
| `desk-computer.css` | `components/pinui/desk-computer.css` | `components/pinui/desk-computer.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { DeskComputer } from "@/components/pinui/DeskComputer";

export default function DeskComputerDemo() {
  return <DeskComputer />;
}
```
