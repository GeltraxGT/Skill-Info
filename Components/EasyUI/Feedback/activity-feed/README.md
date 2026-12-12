# Activity Feed

A developer telemetry and audit log stream featuring category filtering, live real-time event simulation with Framer Motion slide insertions, and expandable JSON payloads.

_Real-time telemetry event stream with expandable audit payloads_

- **Category:** Feedback
- **Source:** https://easyui.site/components/activity-feed
- **Registry:** https://easyui.site/r/activity-feed.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/ActivityFeed.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-19
- **Badges:** Audit Logs, Live Stream, JSON Inspector

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/activity-feed
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/activity-feed.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `activity-feed.tsx` | `src/components/ui/ActivityFeed.tsx` | `components/ui/activity-feed.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Real-time simulation toggle streaming live webhook/deploy events
- Framer Motion layout and AnimatePresence entry transitions
- Category filtering (Deploy, Security, API, System) with live count tags
- Integrated JSON payload inspector with syntax highlighting and copy
- One-click trace ID copying with animated validation feedback

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `events` | `ActivityEvent[]` | `[]` | Array of audit or telemetry activity events |
| `enableLiveSimulation` | `boolean` | `true` | Whether to show the interactive simulated live stream toggle |
| `enableFilters` | `boolean` | `true` | Whether to display category filter pill buttons |
| `enableSearch` | `boolean` | `true` | Whether to show the trace search input |
| `maxEntries` | `number` | `20` | Maximum items retained in stream before pruning |
| `onEventReplay` | `(event: ActivityEvent) => void` | `undefined` | Optional callback to replay a logged event |
| `className` | `string` | `undefined` | Optional custom CSS class |

## Accessibility

- Semantic region container with ARIA feed and log roles
- Accessible button controls for payload expansion and trace copy
- Screen reader compliant status indicators

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { ActivityFeed } from "@/components/ui/activity-feed";

const events = [
  {
    id: "evt-1",
    type: "deploy" as const,
    status: "success" as const,
    title: "Edge Lambda function deployed",
    timestamp: "2 mins ago",
    description: "Release v2.4.0 deployed to us-east-1 and eu-central-1.",
    duration: "240ms",
    traceId: "trc_98fa2",
    actor: { name: "DeployBot" },
    payload: { version: "2.4.0", sha: "8f3b2a" },
  },
  {
    id: "evt-2",
    type: "security" as const,
    status: "warning" as const,
    title: "MFA challenge requested",
    timestamp: "12 mins ago",
    actor: { name: "alex@company.com" },
  },
];

export function Demo() {
  return <ActivityFeed events={events} enableLiveSimulation={true} />;
}
```
