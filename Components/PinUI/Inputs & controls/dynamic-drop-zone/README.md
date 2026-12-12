# Dynamic Drop Zone

A file drop zone that turns into a magnetic black hole.

- **Type:** component
- **Category:** Inputs & controls
- **Source:** https://pinui.xyz/components/dynamic-drop-zone
- **Registry:** https://www.pinui.xyz/r/dynamic-drop-zone.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/dynamic-drop-zone.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `DynamicDropZone.tsx` | `components/pinui/DynamicDropZone.tsx` | `components/pinui/DynamicDropZone.tsx` |
| `dynamic-drop-zone.css` | `components/pinui/dynamic-drop-zone.css` | `components/pinui/dynamic-drop-zone.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { DynamicDropZone } from "@/components/pinui/DynamicDropZone";

export default function DynamicDropZoneDemo() {
  return <DynamicDropZone />;
}
```
