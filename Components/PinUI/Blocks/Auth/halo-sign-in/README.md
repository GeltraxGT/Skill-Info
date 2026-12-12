# Halo Sign In

Auth block. A soft card in a tray, its mark in turning dots.

- **Type:** block
- **Category:** Auth
- **Source:** https://pinui.xyz/blocx/halo-sign-in
- **Registry:** https://www.pinui.xyz/r/blocx/halo-sign-in.json
- **License:** MIT (see `../../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/blocx/halo-sign-in.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `HaloSignIn.tsx` | `components/blocx/HaloSignIn.tsx` | `components/blocx/HaloSignIn.tsx` |
| `halo-sign-in.css` | `components/blocx/halo-sign-in.css` | `components/blocx/halo-sign-in.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { HaloSignIn } from "@/components/blocx/HaloSignIn";

export default function HaloSignInDemo() {
  return <HaloSignIn />;
}
```
