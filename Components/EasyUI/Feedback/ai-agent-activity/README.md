# AI Agent Activity

A timeline component for tracking AI agent reasoning, tool calls, API queries, database fetches, and execution states with inspectable parameters and results.

_Real-time AI agent tool call execution trace and reasoning timeline_

- **Category:** Feedback
- **Source:** https://easyui.site/components/ai-agent-activity
- **Registry:** https://easyui.site/r/ai-agent-activity.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/AIAgentActivity.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-09-21
- **Badges:** AI, Agent, Timeline, Interactive

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/ai-agent-activity
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/ai-agent-activity.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `ai-agent-activity.tsx` | `src/components/ui/AIAgentActivity.tsx` | `components/ui/ai-agent-activity.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Real-time execution timeline supporting thinking, searching, reading, tool execution, API calls, and code running
- Interactive status indicators for pending, running (with active spinner), completed, error, and cancelled states
- Expandable inspector drawer displaying structured inputs, outputs, JSON payloads, and executed code snippets
- Step duration tracking and metadata telemetry badges for deep performance inspection
- One-click global Expand All and Collapse All control buttons in the header
- Smooth Framer Motion layout transitions tuned to physical spring tokens

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `activities` | `AgentActivityItemData[]` | `[]` | Array of activity steps representing the agent execution plan and execution trace |
| `isRunning` | `boolean` | `false` | Indicates whether the agent is currently executing steps in the background |
| `title` | `string` | `'Activity'` | Title displayed in the activity header |
| `agentName` | `string` | `undefined` | Optional agent or pipeline name displayed beside the title |
| `defaultExpandedIds` | `string[]` | `[]` | IDs of activity items that should start in an expanded state |
| `className` | `string` | `undefined` | Custom Tailwind class names for styling overrides |

## Accessibility

- Accessible timeline semantics with ARIA expanded states on expandable detail panels
- Active running steps indicate animated progress with affirmative textual status badges for screen readers
- Full keyboard navigation allowing users to tab through steps and expand/collapse details using Enter or Spacebar

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { AIAgentActivity, type AgentActivityItemData } from "@/components/ui/ai-agent-activity";

export function Demo() {
  const activities: AgentActivityItemData[] = [
    { id: '1', type: 'thinking', title: 'Analyze request', status: 'success', duration: '42ms' },
    { id: '2', type: 'searching', title: 'Search tokens', status: 'success', duration: '94ms' },
    { id: '3', type: 'code_execution', title: 'Generate scaffold', status: 'running' },
  ];

  return (
    <AIAgentActivity
      activities={activities}
      isRunning={true}
    />
  );
}
```
