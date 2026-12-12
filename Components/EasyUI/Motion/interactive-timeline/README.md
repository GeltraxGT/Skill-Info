# Interactive Timeline

A developer-focused milestone and deployment timeline featuring dynamic progress lines, pulsating status nodes, expandable telemetry cards, and commit hash copy.

_Milestone & pipeline tracker with spring progress physics_

- **Category:** Motion
- **Source:** https://easyui.site/components/interactive-timeline
- **Registry:** https://easyui.site/r/interactive-timeline.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/InteractiveTimeline.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-19
- **Badges:** Milestones, Deployment Track, Spring Physics

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/interactive-timeline
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/interactive-timeline.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `interactive-timeline.tsx` | `src/components/ui/InteractiveTimeline.tsx` | `components/ui/interactive-timeline.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Animated continuous progress line with spring physics
- Interactive status nodes (completed, in-progress, pending, failed) with breathing aura
- Collapsible details with metrics grid and commit metadata
- One-click commit hash copying with feedback state
- Accessible semantic list and keyboard navigation structure

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `TimelineItem[]` | `[]` | Array of timeline step items |
| `defaultSelectedId` | `string` | `items[0]?.id` | ID of the item initially expanded |
| `collapsible` | `boolean` | `true` | Whether cards can be expanded/collapsed on click |
| `onItemSelect` | `(item: TimelineItem) => void` | `undefined` | Callback invoked when a timeline node or card is selected |
| `className` | `string` | `undefined` | Optional CSS classes for outer container |

## Accessibility

- Semantic role="region" and role="list" with listitem hierarchy
- Aria-expanded and aria-controls binding on interactive items
- Respects prefers-reduced-motion for smooth height and line transitions
- Visible focus rings for keyboard navigation

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { InteractiveTimeline } from "@/components/ui/interactive-timeline";

const deploymentSteps = [
  {
    id: "step-1",
    title: "Build & Artifact Verification",
    timestamp: "10:42 AM · 48s",
    status: "completed" as const,
    tag: "CI/CD",
    commitHash: "9f8a12bc",
    metrics: [{ label: "Bundle Size", value: "142 KB" }, { label: "Tree Shake", value: "99.4%" }],
  },
  {
    id: "step-2",
    title: "Global Edge Replication",
    timestamp: "10:43 AM · Active",
    status: "in-progress" as const,
    tag: "Infra",
    description: "Replicating immutable build layers across 32 regional edge locations.",
  },
  {
    id: "step-3",
    title: "Traffic Cutover & Smoke Test",
    timestamp: "Pending",
    status: "pending" as const,
    tag: "DNS",
  },
];

export function Demo() {
  return <InteractiveTimeline items={deploymentSteps} />;
}
```
