# Unfold

A paper pop-up book of Minecraft worlds that folds open, room by room.

- **Type:** component
- **Category:** Cards & widgets
- **Source:** https://pinui.xyz/components/unfold
- **Registry:** https://www.pinui.xyz/r/unfold.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/unfold.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `Unfold.tsx` | `components/pinui/Unfold.tsx` | `components/pinui/Unfold.tsx` |
| `unfold-book.tsx` | `components/pinui/unfold-book.tsx` | `components/pinui/unfold-book.tsx` |
| `unfold-fold.ts` | `components/pinui/unfold-fold.ts` | `components/pinui/unfold-fold.ts` |
| `unfold-worlds.ts` | `components/pinui/unfold-worlds.ts` | `components/pinui/unfold-worlds.ts` |
| `unfold-blocks.ts` | `components/pinui/unfold-blocks.ts` | `components/pinui/unfold-blocks.ts` |
| `unfold-pixel.ts` | `components/pinui/unfold-pixel.ts` | `components/pinui/unfold-pixel.ts` |
| `unfold-voxel.ts` | `components/pinui/unfold-voxel.ts` | `components/pinui/unfold-voxel.ts` |
| `unfold-sketch.ts` | `components/pinui/unfold-sketch.ts` | `components/pinui/unfold-sketch.ts` |
| `unfold-paper.ts` | `components/pinui/unfold-paper.ts` | `components/pinui/unfold-paper.ts` |
| `unfold-textures.ts` | `components/pinui/unfold-textures.ts` | `components/pinui/unfold-textures.ts` |
| `unfold-dragon.ts` | `components/pinui/unfold-dragon.ts` | `components/pinui/unfold-dragon.ts` |
| `unfold-model.ts` | `components/pinui/unfold-model.ts` | `components/pinui/unfold-model.ts` |
| `unfold.css` | `components/pinui/unfold.css` | `components/pinui/unfold.css` |

## Dependencies

- npm: `three`, `@react-three/fiber`, `@react-three/drei`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { Unfold } from "@/components/pinui/Unfold";

export default function UnfoldDemo() {
  return <Unfold />;
}
```
