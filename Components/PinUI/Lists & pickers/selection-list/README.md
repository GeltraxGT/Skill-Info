# Selection List

A single-choice list whose halves snap together like magnets.

- **Type:** component
- **Category:** Lists & pickers
- **Source:** https://pinui.xyz/components/selection-list
- **Registry:** https://www.pinui.xyz/r/selection-list.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/selection-list.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `SelectionList.tsx` | `components/pinui/SelectionList.tsx` | `components/pinui/SelectionList.tsx` |
| `selection-list.css` | `components/pinui/selection-list.css` | `components/pinui/selection-list.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { SelectionList } from "@/components/pinui/SelectionList";

export default function SelectionListDemo() {
  return <SelectionList />;
}
```
