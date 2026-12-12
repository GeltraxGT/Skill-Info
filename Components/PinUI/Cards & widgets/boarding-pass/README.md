# Boarding Pass

A boarding pass you tear to board: the ticket turns into particles that fold into a plane and take off.

- **Type:** component
- **Category:** Cards & widgets
- **Source:** https://pinui.xyz/components/boarding-pass
- **Registry:** https://www.pinui.xyz/r/boarding-pass.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/boarding-pass.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `BoardingPass.tsx` | `components/pinui/BoardingPass.tsx` | `components/pinui/BoardingPass.tsx` |
| `boarding-pass-tear.tsx` | `components/pinui/boarding-pass-tear.tsx` | `components/pinui/boarding-pass-tear.tsx` |
| `boarding-pass-layout.ts` | `components/pinui/boarding-pass-layout.ts` | `components/pinui/boarding-pass-layout.ts` |
| `boarding-pass-flight.ts` | `components/pinui/boarding-pass-flight.ts` | `components/pinui/boarding-pass-flight.ts` |
| `boarding-pass-sound.ts` | `components/pinui/boarding-pass-sound.ts` | `components/pinui/boarding-pass-sound.ts` |
| `boarding-pass.css` | `components/pinui/boarding-pass.css` | `components/pinui/boarding-pass.css` |

## Dependencies

- npm: `motion`, `three`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { BoardingPass } from "@/components/pinui/BoardingPass";

export default function BoardingPassDemo() {
  return <BoardingPass />;
}
```
