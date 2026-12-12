# Not Found

A minimal, production-ready 404 / route error component featuring floating spring-physics proximity displacement on individual glyphs, clear typography hierarchy, and accessible recovery actions.

_Minimal spring-displaced 404 error experience with tactile proximity physics_

- **Category:** Feedback
- **Source:** https://easyui.site/components/not-found
- **Registry:** https://easyui.site/r/not-found.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/NotFound.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-23
- **Badges:** 404 Page, Spring Physics, Proximity Response, Micro-interactions, Accessible

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/not-found
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/not-found.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `not-found.tsx` | `src/components/ui/NotFound.tsx` | `components/ui/not-found.tsx` | registry:ui |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Pure floating spring-physics entities for each character with custom mass and damping
- Continuous pointer proximity repulsion without React state re-renders (zero-jank 60fps)
- Mobile-first tactile tap impulse feedback for touch screens
- Strictly adheres to EasyUI dark neutral palette and Sky-400 focus ring
- Full accessibility support with screen reader announcements and semantic heading hierarchy
- Seamless prefers-reduced-motion fallback disabling continuous movement

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `errorCode` | `string` | `'404'` | Main error code glyphs rendered as physical interactive objects |
| `badgeLabel` | `string` | `undefined` | Optional status tag displayed above the glyphs |
| `title` | `string` | `'This page took a wrong turn.'` | Primary heading title |
| `description` | `string` | `'The requested page doesn\'t exist or may have moved.'` | Descriptive secondary body copy |
| `actionLabel` | `string` | `'Go back home'` | Label for the primary recovery action button |
| `onAction` | `() => void` | `undefined` | Callback when primary action button is clicked |
| `secondaryActionLabel` | `string` | `undefined` | Optional label for the secondary action button |
| `onSecondaryAction` | `() => void` | `undefined` | Callback when secondary action button is clicked |
| `className` | `string` | `undefined` | Optional custom container CSS classes |

## Accessibility

- Semantic <section> container with aria-labelledby linked to primary heading
- Visually hidden screen reader status announcement with sr-only
- All interactive controls use native <button> elements with visible focus rings
- Graceful degradation when prefers-reduced-motion is active

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { NotFound } from "@/components/ui/not-found";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#111113]">
      <NotFound
        title="This page took a wrong turn."
        description="The requested page doesn't exist or may have moved."
        actionLabel="Go back home"
        onAction={() => window.location.href = "/"}
      />
    </div>
  );
}
```
