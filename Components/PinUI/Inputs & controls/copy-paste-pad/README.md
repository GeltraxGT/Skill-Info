# Copy Paste Pad

A 3-D aluminium macro pad whose ⌘C and ⌘V copy and paste the theme.

- **Type:** component
- **Category:** Inputs & controls
- **Source:** https://pinui.xyz/components/copy-paste-pad
- **Registry:** https://www.pinui.xyz/r/copy-paste-pad.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/copy-paste-pad.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `CopyPastePad.tsx` | `components/pinui/CopyPastePad.tsx` | `components/pinui/CopyPastePad.tsx` |
| `copy-paste-pad.css` | `components/pinui/copy-paste-pad.css` | `components/pinui/copy-paste-pad.css` |

## Dependencies

- npm: `three@^0.186.1`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { CopyPastePad } from "@/components/pinui/CopyPastePad";

export default function CopyPastePadDemo() {
  return <CopyPastePad />;
}
```
