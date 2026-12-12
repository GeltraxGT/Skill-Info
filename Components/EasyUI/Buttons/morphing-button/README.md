# Morphing Button

A layout-stable interactive action button that smoothly transitions between Idle, Loading, Success, and Error states without jarring jumps or dimension shifts.

_Dimension-preserving state morphing button with fluid icon transitions_

- **Category:** Buttons
- **Source:** https://easyui.site/components/morphing-button
- **Registry:** https://easyui.site/r/morphing-button.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/MorphingButton.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-21
- **Badges:** Buttons, Micro-interactions, State Morphing

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/morphing-button
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/morphing-button.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `morphing-button.tsx` | `src/components/ui/MorphingButton.tsx` | `components/ui/morphing-button.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Zero layout shift architecture preserving natural bounding dimensions across states
- Icon morphing with spring-based scale and translation transitions
- Multiple design presets (Primary, Secondary, Danger, and Ghost)
- Interactive spring tap physics (whileTap scale 0.97)
- Complete disabled and busy ARIA state compatibility

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `status` | `'idle' \| 'loading' \| 'success' \| 'error'` | `'idle'` | Current button lifecycle state |
| `idleText` | `string` | `'Save Changes'` | Label shown in default resting state |
| `loadingText` | `string` | `'Saving...'` | Label shown when operation is pending |
| `successText` | `string` | `'Saved'` | Label shown upon successful completion |
| `errorText` | `string` | `'Failed'` | Label shown when operation fails |
| `variant` | `'primary' \| 'secondary' \| 'danger' \| 'ghost'` | `'primary'` | Visual surface styling preset |

## Accessibility

- ARIA live role="button" with dynamic aria-busy during loading
- Focus-visible ring conforming to EasyUI accessibility tokens
- Screen readers announce state changes without losing focus target

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { MorphingButton } from "@/components/ui/morphing-button";

export function Demo() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleClick = () => {
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => setStatus('idle'), 2000);
    }, 1500);
  };

  return (
    <MorphingButton
      status={status}
      idleText="Deploy Project"
      loadingText="Building Edge..."
      successText="Deployed ✓"
      onClick={handleClick}
    />
  );
}
```
