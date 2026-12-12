# Product Tour

An interactive product walkthrough with spring-animated spotlight cutout, auto-scrolling targets, responsive bottom-sheet docking, and keyboard navigation.

_Interactive walkthrough with spring spotlight cutout and responsive docking_

- **Category:** Feedback
- **Source:** https://easyui.site/components/product-tour
- **Registry:** https://easyui.site/r/product-tour.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/ProductTour.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-10-13
- **Badges:** Walkthrough, Spotlight, Spring Physics, Keyboard Nav, Portal

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/product-tour
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/product-tour.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `product-tour.tsx` | `src/components/ui/ProductTour.tsx` | `components/ui/product-tour.tsx` | registry:ui |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Spring-animated SVG mask spotlight that smoothly transitions between target elements
- Automatic scroll-into-view with scroll settlement detection before positioning
- Responsive viewport placement: floating tooltip on desktop, docked bottom sheet on mobile
- Complete keyboard controls (Left/Right arrows to navigate, Escape to dismiss, Tab trapping)
- Dynamic height animation with ResizeObserver as step copy changes
- Reduced motion support and full dark and light mode styling

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `steps` | `TourStep[]` | `` | List of tour steps with target selector, title, body, and placement preference |
| `open` | `boolean` | `` | Controls whether the spotlight tour overlay is open |
| `onClose` | `(reason: TourCloseReason) => void` | `` | Callback triggered when tour completes, is skipped, or is dismissed |
| `onStepChange` | `(index: number) => void` | `undefined` | Optional callback invoked whenever the active step index changes |
| `startAt` | `number` | `0` | Zero-based initial step index when the tour opens |
| `closeOnOverlayClick` | `boolean` | `false` | Whether clicking the dim overlay dismisses the tour |

## Accessibility

- Uses role="dialog" with aria-modal="true" and aria-live="polite" for dynamic step announcements
- Captures focus on open and returns focus to the initiating element upon dismissal
- Traps Tab navigation strictly within the tour dialog buttons
- Full keyboard shortcuts: Left/Right arrows for steps, Escape to dismiss
- Respects prefers-reduced-motion by bypassing springs and scroll animations

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { useState } from "react";
import { ProductTour, type TourStep } from "@/components/ui/product-tour";

export function Demo() {
  const [open, setOpen] = useState(false);

  const steps: TourStep[] = [
    { title: "Welcome", body: "Let's take a quick tour around the interface." },
    { target: "#search-input", title: "Global Search", body: "Quickly locate projects and assets.", placement: "bottom" },
    { target: "#actions-panel", title: "Actions", body: "Create or import documents here.", placement: "left" },
  ];

  return (
    <div>
      <button onClick={() => setOpen(true)}>Start Tour</button>
      <ProductTour open={open} steps={steps} onClose={() => setOpen(false)} />
    </div>
  );
}
```
