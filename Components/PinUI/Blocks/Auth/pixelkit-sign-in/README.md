# Pixelkit Sign In

Auth block. A lime tile, three providers and a magic link.

- **Type:** block
- **Category:** Auth
- **Source:** https://pinui.xyz/blocx/pixelkit-sign-in
- **Registry:** https://www.pinui.xyz/r/blocx/pixelkit-sign-in.json
- **License:** MIT (see `../../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/blocx/pixelkit-sign-in.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `PixelkitSignIn.tsx` | `components/blocx/PixelkitSignIn.tsx` | `components/blocx/PixelkitSignIn.tsx` |
| `pixelkit-sign-in.css` | `components/blocx/pixelkit-sign-in.css` | `components/blocx/pixelkit-sign-in.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { PixelkitSignIn } from "@/components/blocx/PixelkitSignIn";

export default function PixelkitSignInDemo() {
  return <PixelkitSignIn />;
}
```
