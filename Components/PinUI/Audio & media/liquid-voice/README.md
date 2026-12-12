# Liquid Voice

A voice-input pill of real liquid glass that stretches into a recorder.

- **Type:** component
- **Category:** Audio & media
- **Source:** https://pinui.xyz/components/liquid-voice
- **Registry:** https://www.pinui.xyz/r/liquid-voice.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/liquid-voice.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `LiquidVoice.tsx` | `components/pinui/LiquidVoice.tsx` | `components/pinui/LiquidVoice.tsx` |
| `liquid-voice.css` | `components/pinui/liquid-voice.css` | `components/pinui/liquid-voice.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { LiquidVoice } from "@/components/pinui/LiquidVoice";

export default function LiquidVoiceDemo() {
  return <LiquidVoice />;
}
```
