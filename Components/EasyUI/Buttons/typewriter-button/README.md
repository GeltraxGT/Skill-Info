# Typewriter Button

An interactive button that reveals its label character-by-character with optional synthesized mechanical audio feedback.

_Character-by-character reveal with mechanical sound feedback_

- **Category:** Buttons
- **Source:** https://easyui.site/components/typewriter-button
- **Registry:** https://easyui.site/r/typewriter-button.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/TypewriterButton.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-24
- **Badges:** Web Audio API, Framer Motion, Tactile Audio, Accessible

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/typewriter-button
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/typewriter-button.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `typewriter-button.tsx` | `src/components/ui/TypewriterButton.tsx` | `components/ui/typewriter-button.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Progressive character-by-character typewriter reveal with blinking cursor
- Synthesized mechanical click sound generated dynamically via Web Audio API (zero audio file assets)
- Configurable typing speed, sound volume, variants, and auto-start mode
- Full accessibility with complete aria-label announcement and keyboard triggers

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `string` | `` | Label text to type out |
| `charDuration` | `number` | `75` | Milliseconds per character reveal |
| `soundEnabled` | `boolean` | `false` | Enables mechanical keystroke sound cues |
| `soundVolume` | `number` | `0.25` | Web Audio synthesizer output volume (0 to 1) |
| `variant` | `'primary' \| 'secondary' \| 'outline'` | `'primary'` | Styling appearance |
| `autoStart` | `boolean` | `false` | Begins typing immediately upon mounting |
| `onComplete` | `() => void` | `undefined` | Callback on typing completion |

## Accessibility

- Always contains full text in aria-label to prevent truncated screen reader speech
- Respects reduced motion by immediately rendering full text if desired
- Interactive <button> element with standard keyboard activation

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { TypewriterButton } from "@/components/ui/typewriter-button";

export function Demo() {
  return (
    <div className="flex items-center gap-4">
      <TypewriterButton soundEnabled variant="primary">
        npm install @easyui/react
      </TypewriterButton>
    </div>
  );
}
```
