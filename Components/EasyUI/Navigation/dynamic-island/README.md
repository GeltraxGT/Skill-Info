# Dynamic Island

A physical morphing island component that smoothly transitions between a compact indicator, interactive summary, profile card, and social dock with spring physics.

_Continuous physical morphing island with spring layout physics_

- **Category:** Navigation
- **Source:** https://easyui.site/components/dynamic-island
- **Registry:** https://easyui.site/r/dynamic-island.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/DynamicIsland.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-10-05
- **Badges:** Navigation, Layout Morphing, Spring Physics, Interactive

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/dynamic-island
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/dynamic-island.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `dynamic-island.tsx` | `src/components/ui/DynamicIsland.tsx` | `components/ui/dynamic-island.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Continuous physical morphing between collapsed, expanded, profile, and share states
- Spring-based layout-aware geometry and radius interpolation with no abrupt snapping
- Persistent spatial continuity for the avatar across collapsed and profile states
- Fully accessible keyboard navigation with Escape key dismissal and click-outside collapse
- Configurable social dock supporting predefined platform detection and custom links
- Light and dark mode compatibility adhering strictly to the EasyUI design token system
- Respects prefers-reduced-motion media query with instant fallback states

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `avatar` | `string` | `undefined` | URL of user avatar image |
| `avatarAlt` | `string` | `undefined` | Alt text for the avatar image |
| `name` | `string` | `'Suraj Maurya'` | Display name in expanded and profile views |
| `role` | `string` | `'Frontend Developer'` | Subtitle or profession title |
| `description` | `string` | `'Building thoughtful interfaces...'` | Bio or description text rendered in profile view |
| `greeting` | `string` | `'Hello, I am [name]'` | Custom message displayed in expanded state |
| `statusText` | `string` | `'Available for work'` | Optional availability chip displayed beside name |
| `metadata` | `DynamicIslandMetadataItem[]` | `undefined` | Key-value badges rendered in profile card |
| `socials` | `DynamicIslandSocials` | `5 default links` | Social links as an array of items or platform key-value object |
| `state` | `'collapsed' \| 'expanded' \| 'profile' \| 'share'` | `undefined` | Controlled state value |
| `defaultState` | `'collapsed' \| 'expanded' \| 'profile' \| 'share'` | `'collapsed'` | Initial uncontrolled state |
| `onStateChange` | `(state: DynamicIslandState) => void` | `undefined` | Callback invoked whenever state changes |
| `profileContent` | `ReactNode` | `undefined` | Custom ReactNode replacing default profile body |
| `shareContent` | `ReactNode` | `undefined` | Custom ReactNode replacing default share dock |
| `className` | `string` | `undefined` | Optional additional styling applied to the island container |

## Accessibility

- Semantic native button and anchor elements with descriptive aria-labels
- Escape key dismisses island back to collapsed state
- Clicking outside the island boundary automatically collapses it
- Full keyboard tabbing order across controls and social anchors with focus-ring outlines
- Respects prefers-reduced-motion query by eliminating spring animations

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { DynamicIsland } from "@/components/ui/dynamic-island";

export function Demo() {
  return (
    <DynamicIsland
      name="Suraj Maurya"
      role="Frontend Developer"
      description="Building thoughtful interfaces with React and Next.js."
      statusText="Available for hire"
      socials={{
        github: "https://github.com/Surajmaurya1",
        x: "https://x.com",
        linkedin: "https://linkedin.com",
        instagram: "https://instagram.com",
        email: "mailto:suraj@example.com",
      }}
    />
  );
}
```
