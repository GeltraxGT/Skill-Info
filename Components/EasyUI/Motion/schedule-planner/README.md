# Schedule Planner

A responsive, interactive calendar task scheduler with Day, Week, and Month views, drag-and-drop time blocks, reorderable agenda list, and weekly task overview.

_Interactive calendar scheduler with drag-and-drop time blocks & agenda_

- **Category:** Motion
- **Source:** https://easyui.site/components/schedule-planner
- **Registry:** https://easyui.site/r/schedule-planner.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/SchedulePlanner.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-11-29T07:41:12.926Z
- **Badges:** Motion, Tailwind, Interactive

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/schedule-planner
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/schedule-planner.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `schedule-planner.tsx` | `src/components/ui/SchedulePlanner.tsx` | `components/ui/schedule-planner.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Day, Week, and Month views with animated spring tab transitions
- Drag-and-drop event repositioning and bottom-edge duration resizing
- Reorderable daily agenda panel that automatically swaps task time slots
- Weekly tasks overview with a segmented striped progress bar
- Built-in task composer modal with color swatches and adaptive light/dark theme

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `tasks` | `ScheduleTask[]` | `undefined` | Controlled array of scheduled tasks |
| `defaultTasks` | `ScheduleTask[]` | `DEFAULT_SCHEDULE_TASKS` | Initial tasks rendered when used in uncontrolled mode |
| `onTasksChange` | `(tasks: ScheduleTask[]) => void` | `undefined` | Callback fired when tasks are added, moved, resized, reordered, or deleted |
| `initialDate` | `string` | `'2026-11-22'` | Initial anchor date in YYYY-MM-DD format |
| `initialView` | `'day' \| 'week' \| 'month'` | `'week'` | Default calendar view mode |
| `syncLabel` | `string` | `'Synced'` | Optional status badge text shown next to the subtitle |
| `className` | `string` | `undefined` | Optional custom Tailwind styling |

## Accessibility

- Respects prefers-reduced-motion media query
- Semantic tablist roles and aria-selected states for view switching
- Accessible button labels for task completion, reordering, and navigation

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { SchedulePlanner } from "@/components/ui/schedule-planner";

export function Demo() {
  return (
    <SchedulePlanner
      initialDate="2026-11-22"
      initialView="week"
    />
  );
}
```
