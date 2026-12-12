# Magnify

A type specimen you inspect with a real magnifying glass.

- **Type:** component
- **Category:** Cards & widgets
- **Source:** https://pinui.xyz/components/magnify
- **Registry:** https://www.pinui.xyz/r/magnify.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/magnify.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `Magnify.tsx` | `components/pinui/Magnify.tsx` | `components/pinui/Magnify.tsx` |
| `magnify.css` | `components/pinui/magnify.css` | `components/pinui/magnify.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { Magnify } from "@/components/pinui/Magnify";

export default function MagnifyDemo() {
  return <Magnify />;
}
```
