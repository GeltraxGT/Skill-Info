# VelocityToast

A toast that enters with velocity and settles, with a progress indicator that responds naturally — pauses on hover, resumes with no jump, and eases slightly in the final 10% so dismissal feels intentional.

_Enters with velocity, settles naturally_

- **Category:** Feedback
- **Source:** https://easyui.site/components/velocity-toast
- **Registry:** https://easyui.site/r/velocity-toast.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/VelocityToast.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-03
- **Badges:** Velocity Entry, Natural Progress, Accessible, Light & Dark

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/velocity-toast
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/velocity-toast.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `velocity-toast.tsx` | `src/components/ui/VelocityToast.tsx` | `components/ui/velocity-toast.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Entry animation starts further out (y: 22px) for higher perceived velocity, then springs to rest
- Progress indicator uses a slight ease-in (pow 1.05) so the final 10% feels decisive
- Hover pauses progress without visual jump; resume picks up from the remaining time
- 6 position presets, 5 variant tones, optional custom icon
- Light/dark theme aware — works in both palettes

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `open` | `boolean` | `undefined` | Whether the toast is visible |
| `onDismiss` | `() => void` | `undefined` | Called when toast is dismissed (auto or manual) |
| `title` | `string` | `undefined` | Toast title |
| `description` | `string` | `undefined` | Secondary description |
| `duration` | `number` | `4000` | Auto-dismiss duration in ms |
| `variant` | `'default' \| 'success' \| 'warning' \| 'error' \| 'info'` | `'default'` | Visual tone |
| `position` | `VelocityToastPosition` | `'bottom-center'` | Screen placement |
| `showProgress` | `boolean` | `true` | Show countdown progress bar |

## Accessibility

- role="status" with aria-live="polite" for screen readers
- Hover pause is non-disruptive — no focus traps or input blocking
- Visual close button is keyboard-reachable with focus-ring

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { useState } from "react";
import { VelocityToast } from "@/components/ui/velocity-toast";
import { PressButton } from "@/components/ui/press-button";

export function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <PressButton onClick={() => setOpen(true)}>Show toast</PressButton>
      <VelocityToast
        open={open}
        onDismiss={() => setOpen(false)}
        title="File uploaded"
        description="easyui-2026-09.zip is ready."
        variant="success"
        position="bottom-right"
      />
    </>
  );
}
```
