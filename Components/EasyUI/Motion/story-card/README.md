# Story Cards

A responsive, accessible story cards carousel for React applications built with Tailwind CSS and Framer Motion.

_Responsive interactive story cards carousel_

- **Category:** Motion
- **Source:** https://easyui.site/components/story-card
- **Registry:** https://easyui.site/r/story-card.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/StoryCard.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-12T10:03:04.539Z
- **Badges:** Motion, Tailwind, Interactive

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/story-card
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/story-card.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `story-card.tsx` | `src/components/ui/StoryCard.tsx` | `components/ui/story-card.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Infinite loop carousel with continuous smooth transitions
- Responsive horizontal story card layout
- Large featured card with compact preview cards
- Mouse wheel and trackpad horizontal/vertical scroll support
- Touch swipe and drag gesture navigation
- Smooth spring-powered layout animations
- Previous and next navigation controls
- Clickable story previews for quick navigation
- Optional autoplay with configurable interval and hover pause
- Keyboard navigation with arrow keys
- Hardware accelerated animations
- Respects reduced-motion preferences
- Customizable appearance with standard Tailwind utility classes

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `cards` | `StoryCard[]` | `undefined` | Array of story cards containing title, image, description, and optional link information |
| `initialIndex` | `number` | `0` | Index of the story displayed initially |
| `loop` | `boolean` | `true` | Enables endless circular scrolling through the cards |
| `enableWheelScroll` | `boolean` | `true` | Allows trackpad or mouse wheel gestures to scroll through cards |
| `autoPlay` | `boolean` | `false` | Automatically advances through the story cards |
| `autoPlayInterval` | `number` | `5000` | Time in milliseconds between automatic story transitions |
| `showNavigation` | `boolean` | `true` | Controls whether previous and next navigation buttons are displayed |
| `title` | `string` | `"What's happening"` | Custom title heading for the story cards section |
| `subtitle` | `string` | `"Discover the latest stories."` | Custom subtitle for the story cards section |
| `className` | `string` | `undefined` | Optional custom Tailwind styling for the component wrapper |

## Accessibility

- Respects prefers-reduced-motion media query
- Provides semantic section and button elements
- Supports keyboard navigation with left and right arrow keys
- Provides accessible labels for navigation controls and stories
- Uses aria-current to identify the active story
- Uses descriptive image alt text for story images
- Maintains visible focus states for interactive elements

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { StoryCards } from "@/components/ui/StoryCard";

export function Demo() {
  return (
    <StoryCards
      cards={[
        {
          id: 1,
          title: "Annual letter 2025",
          description:
            "We survived another year of meetings, deadlines, bugs, and pretending everything was part of the plan.",
          image:
            "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=85",
          imageAlt: "Modern office interior",
          ctaLabel: "Read the damage",
        },
        {
          id: 2,
          title: "Building for the future",
          description:
            "A deep dive into how we build things nobody asked for, then spend three weeks fixing them.",
          image:
            "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85",
          imageAlt: "Team collaborating in an office",
          ctaLabel: "See the chaos",
        },
        {
          id: 3,
          title: "Inside the journey",
          description:
            "One person's inspiring journey from 'this should be easy' to 47 browser tabs and a Stack Overflow account.",
          image:
            "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
          imageAlt: "Person exploring a landscape",
          ctaLabel: "Join the adventure",
        },
        {
          id: 4,
          title: "The internet economy",
          description:
            "An extremely serious investigation into why everything costs money, including things that used to be free.",
          image:
            "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85",
          imageAlt: "Technology infrastructure",
          ctaLabel: "Understand capitalism",
        }
        }
    />
  );
}
```
