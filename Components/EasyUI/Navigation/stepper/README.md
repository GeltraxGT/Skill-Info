# Stepper

A multi-step progress indicator with line fills, gliding active rings, drawing checkmarks, and direction-aware sliding step panels.

_Animated connector line, gliding focus ring, and step panels_

- **Category:** Navigation
- **Source:** https://easyui.site/components/stepper
- **Registry:** https://easyui.site/r/stepper.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/stepper.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-10-11
- **Badges:** Connector Line, Draw Checkmark, Directional Panels, Light & Dark

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/stepper
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/stepper.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `stepper.tsx` | `src/components/ui/stepper.tsx` | `components/ui/stepper.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Connector line fills smoothly as you advance through steps
- A single active indicator ring glides between steps using Framer Motion layoutId
- Completed step checkmark animates its stroke path on completion
- Direction-aware StepPanels: slides left/right depending on forward or backward navigation
- Horizontal and vertical layouts, clickable completed steps, and responsive mobile labels

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `steps` | `Step[]` | `undefined` | List of steps with title and optional description |
| `current` | `number` | `0` | Zero-based index of the active step |
| `onStepChange` | `(index: number) => void` | `undefined` | Callback enabling jump-back clicks on completed steps |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Layout direction of the stepper line |
| `className` | `string` | `undefined` | Additional CSS classes for the stepper container |

## Accessibility

- Uses semantic <ol aria-label="Progress"> and <li> elements with aria-current="step"
- Provides hidden text "(completed)" for screen readers on completed steps
- Full keyboard navigation and visible focus rings for interactive step buttons

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { Stepper, StepPanels, type Step } from "@/components/ui/stepper";

const steps: Step[] = [
  { title: "Account", description: "Your details" },
  { title: "Workspace", description: "Name it" },
  { title: "Invite", description: "Optional" },
  { title: "Done" },
];

const [current, setCurrent] = React.useState(0);

<Stepper steps={steps} current={current} onStepChange={setCurrent} />
<StepPanels current={current}>
  <div>Step 1 content</div>
  <div>Step 2 content</div>
  <div>Step 3 content</div>
  <div>Step 4 content</div>
</StepPanels>
```
