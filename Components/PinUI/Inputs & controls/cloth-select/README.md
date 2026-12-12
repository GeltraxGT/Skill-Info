# Cloth Select

A select whose menu falls out of the trigger like a sheet of cloth, and stretches when you pull it.

- **Type:** component
- **Category:** Inputs & controls
- **Source:** https://pinui.xyz/components/cloth-select
- **Registry:** https://www.pinui.xyz/r/cloth-select.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/cloth-select.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `ClothSelect.tsx` | `components/pinui/ClothSelect.tsx` | `components/pinui/ClothSelect.tsx` |
| `cloth-select-engine.ts` | `components/pinui/cloth-select-engine.ts` | `components/pinui/cloth-select-engine.ts` |
| `cloth-select.css` | `components/pinui/cloth-select.css` | `components/pinui/cloth-select.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { ClothSelect } from "@/components/pinui/ClothSelect";

export default function ClothSelectDemo() {
  return <ClothSelect />;
}
```
