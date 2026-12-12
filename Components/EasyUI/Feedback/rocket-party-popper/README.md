# Rocket Party Popper

An interactive black rocket launch that blasts into a colorful party popper confetti shower to reveal celebratory milestones.

_Lift-off milestone celebration with colorful confetti blast_

- **Category:** Feedback
- **Source:** https://easyui.site/components/rocket-party-popper
- **Registry:** https://easyui.site/r/rocket-party-popper.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/RocketPartyPopper.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-28
- **Badges:** Party Popper, Confetti Blast, Interactive Motion, Milestones

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/rocket-party-popper
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/rocket-party-popper.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `rocket-party-popper.tsx` | `src/components/ui/RocketPartyPopper.tsx` | `components/ui/rocket-party-popper.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Sleek matte black rocket capsule with thruster ember anticipation
- Smooth lift-off acceleration trailing thruster flame and smoke
- 360° Colorful party popper confetti explosion with physics gravity and flutter
- Apple-grade fluid spring reveal for celebratory milestone cards
- Built-in replay and reset support for repeatable celebratory interactions

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `string` | `'Mission Accomplished'` | Primary celebration headline |
| `description` | `string` | `'All checks passed and your release is ready to deploy.'` | Supporting celebration description |
| `metric` | `string` | `'100% Production Ready'` | Metadata badge shown on milestone card |
| `triggerLabel` | `string` | `'Launch celebration'` | Label for the launch button |
| `confettiCount` | `number` | `50` | Total confetti particles spawned on blast |
| `defaultLaunched` | `boolean` | `false` | Initial launched/revealed state |
| `onLaunch` | `() => void` | `undefined` | Callback fired on launch trigger |
| `onReset` | `() => void` | `undefined` | Callback fired on reset |

## Accessibility

- Revealed milestone card uses role="status" and aria-live="polite"
- Supports prefers-reduced-motion with instant graceful celebration transition
- Full keyboard interaction via Enter and Spacebar

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { RocketPartyPopper } from "@/components/ui/rocket-party-popper";

export function Demo() {
  return (
    <RocketPartyPopper
      title="Release Shipped"
      description="All registry, lint, and SEO checks passed."
      metric="v2.4.0 Live"
      onLaunch={() => console.log('Rocket Launched!')}
    />
  );
}
```
