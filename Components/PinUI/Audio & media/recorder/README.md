# Recorder

A voice recorder with a waveform that scrolls under the playhead.

- **Type:** component
- **Category:** Audio & media
- **Source:** https://pinui.xyz/components/recorder
- **Registry:** https://www.pinui.xyz/r/recorder.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/recorder.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `Recorder.tsx` | `components/pinui/Recorder.tsx` | `components/pinui/Recorder.tsx` |
| `recorder.css` | `components/pinui/recorder.css` | `components/pinui/recorder.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { Recorder } from "@/components/pinui/Recorder";

export default function RecorderDemo() {
  return <Recorder />;
}
```
