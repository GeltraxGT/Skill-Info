# Text Scramble Decoder

A controlled text reveal that resolves scrambled glyphs into readable copy without changing the text semantics.

_Controlled technical typography reveal_

- **Category:** Motion
- **Source:** https://easyui.site/components/text-scramble-decoder
- **Registry:** https://easyui.site/r/text-scramble-decoder.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/TextScrambleDecoder.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-28
- **Badges:** Typography, Reduced Motion, Interactive

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/text-scramble-decoder
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/text-scramble-decoder.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `text-scramble-decoder.tsx` | `src/components/ui/TextScrambleDecoder.tsx` | `components/ui/text-scramble-decoder.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Position-staged character resolution with a stable final state
- Mount, hover, and manual replay trigger modes
- Configurable glyph set and duration

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `text` | `string` | `` | Final readable text announced to assistive technology |
| `characters` | `string` | `A-Z, 0-9, symbols` | Characters used during the temporary scramble phase |
| `duration` | `number` | `900` | Decode duration in milliseconds |
| `trigger` | `'mount' \| 'hover' \| 'manual'` | `'mount'` | When the decode sequence should run |

## Accessibility

- The readable text is exposed through aria-label while animated glyphs are hidden from assistive technology
- Reduced motion renders the final text immediately

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { TextScrambleDecoder } from "@/components/ui/text-scramble-decoder";

export function Demo() {
  return (
    <TextScrambleDecoder
      text="EASYUI.REGISTRY.SYNCED"
      trigger="manual"
      duration={1000}
    />
  );
}
```
