# Cover Drop

A cover field you fill by dropping a photo in, and the photo rebuilds itself grain by grain.

- **Type:** component
- **Category:** Inputs & controls
- **Source:** https://pinui.xyz/components/cover-drop
- **Registry:** https://www.pinui.xyz/r/cover-drop.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/cover-drop.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `CoverDrop.tsx` | `components/pinui/CoverDrop.tsx` | `components/pinui/CoverDrop.tsx` |
| `cover-drop-particles.ts` | `components/pinui/cover-drop-particles.ts` | `components/pinui/cover-drop-particles.ts` |
| `cover-drop.css` | `components/pinui/cover-drop.css` | `components/pinui/cover-drop.css` |

## Dependencies

- npm: none
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { CoverDrop } from "@/components/pinui/CoverDrop";

export default function CoverDropDemo() {
  return <CoverDrop />;
}
```
