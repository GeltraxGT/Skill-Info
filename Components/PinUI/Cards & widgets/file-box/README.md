# File Box

A cardboard file box whose folders lift out by their tabs.

- **Type:** component
- **Category:** Cards & widgets
- **Source:** https://pinui.xyz/components/file-box
- **Registry:** https://www.pinui.xyz/r/file-box.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/file-box.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `FileBox.tsx` | `components/pinui/FileBox.tsx` | `components/pinui/FileBox.tsx` |
| `file-box.css` | `components/pinui/file-box.css` | `components/pinui/file-box.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { FileBox } from "@/components/pinui/FileBox";

export default function FileBoxDemo() {
  return <FileBox />;
}
```
