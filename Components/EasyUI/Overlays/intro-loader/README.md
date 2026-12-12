# Intro Loader

An Apple-inspired multilingual welcome splash and intro loader that rapidly cycles localized greetings with fluid blur transitions, progress tracking, and accessible skip controls.

_Apple-style multilingual greeting welcome splash_

- **Category:** Overlays
- **Source:** https://easyui.site/components/intro-loader
- **Registry:** https://easyui.site/r/intro-loader.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/IntroLoader.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-28
- **Badges:** Apple Welcome, Multilingual, Splash Screen, Fluid Blur, Accessible

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/intro-loader
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/intro-loader.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `intro-loader.tsx` | `src/components/ui/IntroLoader.tsx` | `components/ui/intro-loader.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Rapid multilingual greeting cycling inspired by Apple OS welcome splash
- Fluid blur, scale, and opacity entry transitions calibrated with cubic-bezier curves
- Apple-style hairline progress indicator tracking sequence completion
- Keyboard and tactile skip mechanism (ESC key or dedicated discrete button)
- Full accessibility support with aria-live announcements and reduced-motion fallbacks
- Supports both full-screen initial overlay and inline documentation preview modes

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `greetings` | `(string \| GreetingItem)[]` | `['Hello', 'Hola', 'Bonjour', ...]` | Array of localized greeting strings or objects with text and lang to cycle through |
| `fullScreen` | `boolean` | `true` | Whether to render as a fixed full-screen overlay or inline container |
| `intervalMs` | `number` | `240` | Milliseconds per greeting cycle |
| `showProgress` | `boolean` | `true` | Whether to display the Apple-style hairline progress bar |
| `showLangBadge` | `boolean` | `true` | Whether to display country language badges |
| `allowSkip` | `boolean` | `true` | Whether to enable ESC key and Skip button dismissals |
| `speedMultiplier` | `number` | `1` | Speed multiplier for the animation sequence |
| `onComplete` | `() => void` | `undefined` | Callback fired when welcome sequence completes |

## Accessibility

- Screen reader live region (aria-live="polite" and aria-atomic="true") for real-time announcements
- Full keyboard dismissibility with Escape key listener
- Complete prefers-reduced-motion fallback jumping directly to finish
- Dialog role with aria-label="Welcome intro screen" and clean tree unmounting upon finish

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { IntroLoader } from "@/components/ui/intro-loader";
import { useState } from "react";

export function Demo() {
  const [loading, setLoading] = useState(true);

  if (loading) {
    return (
      <IntroLoader
        allowSkip={true}
        showProgress={true}
        onComplete={() => setLoading(false)}
      />
    );
  }

  return (
    <main className="min-h-screen bg-[#050505] text-[#FAFAFA] p-8">
      <h1>Welcome to the Application</h1>
    </main>
  );
}
```
