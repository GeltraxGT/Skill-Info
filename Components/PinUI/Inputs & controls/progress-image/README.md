# Progress Image

A rollout card whose photograph is the progress bar.

- **Type:** component
- **Category:** Inputs & controls
- **Source:** https://pinui.xyz/components/progress-image
- **Registry:** https://www.pinui.xyz/r/progress-image.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/progress-image.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `ProgressImage.tsx` | `components/pinui/ProgressImage.tsx` | `components/pinui/ProgressImage.tsx` |
| `progress-image.css` | `components/pinui/progress-image.css` | `components/pinui/progress-image.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { ProgressImage } from "@/components/pinui/ProgressImage";

export default function ProgressImageDemo() {
  return <ProgressImage />;
}
```
