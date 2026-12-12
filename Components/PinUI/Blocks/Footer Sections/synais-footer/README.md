# Synais Footer

Footer block. Dark link columns over a giant cream wordmark.

- **Type:** block
- **Category:** Footer Sections
- **Source:** https://pinui.xyz/blocx/synais-footer
- **Registry:** https://www.pinui.xyz/r/blocx/synais-footer.json
- **License:** MIT (see `../../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/blocx/synais-footer.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `SynaisFooter.tsx` | `components/blocx/SynaisFooter.tsx` | `components/blocx/SynaisFooter.tsx` |
| `synais-footer.css` | `components/blocx/synais-footer.css` | `components/blocx/synais-footer.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { SynaisFooter } from "@/components/blocx/SynaisFooter";

export default function SynaisFooterDemo() {
  return <SynaisFooter />;
}
```
