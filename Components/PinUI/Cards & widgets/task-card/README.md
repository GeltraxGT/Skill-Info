# Task Card

A task with subtasks on a connector tree, progress, priority and status.

- **Type:** component
- **Category:** Cards & widgets
- **Source:** https://pinui.xyz/components/task-card
- **Registry:** https://www.pinui.xyz/r/task-card.json
- **License:** MIT (see `../../LICENSE-PinUI.md`)

## Install

```bash
npx shadcn@latest add https://www.pinui.xyz/r/task-card.json
```

## Files

| Local file | Registry path | Installs to |
|---|---|---|
| `TaskCard.tsx` | `components/pinui/TaskCard.tsx` | `components/pinui/TaskCard.tsx` |
| `task-card.css` | `components/pinui/task-card.css` | `components/pinui/task-card.css` |

## Dependencies

- npm: `motion`
- React / Next.js project; each component ships its own CSS file (imported by the component) and is self-contained — no shadcn/ui primitives or `cn()` helper required unless listed above.

## Example

Composed minimal usage (upstream publishes no usage snippet in the registry; see the source page for the live demo and any props):

```tsx
import { TaskCard } from "@/components/pinui/TaskCard";

export default function TaskCardDemo() {
  return <TaskCard />;
}
```
