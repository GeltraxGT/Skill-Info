# Prompt Composer

An assistant's field with its quick actions fanned out behind it.

- **Type:** component
- **Category:** Inputs & controls
- **Source:** https://pinui.xyz/components/prompt-composer
- **Registry:** https://www.pinui.xyz/r/prompt-composer.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/prompt-composer.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `PromptComposer.tsx` | `components/pinui/PromptComposer.tsx` | `components/pinui/PromptComposer.tsx` |
| `prompt-composer.css` | `components/pinui/prompt-composer.css` | `components/pinui/prompt-composer.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { PromptComposer } from "@/components/pinui/PromptComposer";

export default function PromptComposerDemo() {
  return <PromptComposer />;
}
```
