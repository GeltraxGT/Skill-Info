# Batch Gesture Tray

A touch-ready contextual tray that slides into view upon item selection, presenting bulk actions and real-time count telemetry.

_Spring floating tray with multi-select batch actions_

- **Category:** Feedback
- **Source:** https://easyui.site/components/batch-gesture-tray
- **Registry:** https://easyui.site/r/batch-gesture-tray.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/BatchGestureTray.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-24
- **Badges:** Framer Motion, Spring Physics, Batch Actions, Accessible

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/batch-gesture-tray
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/batch-gesture-tray.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `batch-gesture-tray.tsx` | `src/components/ui/BatchGestureTray.tsx` | `components/ui/batch-gesture-tray.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Spring slide-up bottom tray appearing automatically when 1 or more items are selected
- Integrated selection counter badge with Select-All / Deselect-All triggers
- Async action loading indicators preventing double-submission
- Dismissal via close button, escape key, or outside tap

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `BatchItem[]` | `` | Array of selectable list items (id, title, subtitle) |
| `actions` | `BatchAction[]` | `` | Array of batch action buttons (id, label, icon, action, color) |
| `selectedIds` | `string[]` | `undefined` | Controlled array of selected item IDs |
| `onSelectionChange` | `(ids: string[]) => void` | `undefined` | Selection state callback |
| `onActionComplete` | `(actionId: string) => void` | `undefined` | Callback fired on action finish |

## Accessibility

- Accessible checkbox toggle state and keyboard selection
- aria-live announcements when item selection counter changes
- Full keyboard tab access through tray action buttons

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { BatchGestureTray } from "@/components/ui/batch-gesture-tray";
import { Trash2, Archive, Download } from "lucide-react";

export function Demo() {
  const items = [
    { id: '1', title: 'serverless-edge-fn.ts', subtitle: 'Modified 4m ago' },
    { id: '2', title: 'redis-cache-layer.ts', subtitle: 'Modified 1h ago' },
    { id: '3', title: 'schema-validation.ts', subtitle: 'Modified 3h ago' },
  ];

  const actions = [
    { id: 'download', label: 'Export', icon: <Download className="w-3.5 h-3.5" />, action: async () => {} },
    { id: 'archive', label: 'Archive', icon: <Archive className="w-3.5 h-3.5" />, action: async () => {} },
    { id: 'delete', label: 'Delete', color: 'danger' as const, icon: <Trash2 className="w-3.5 h-3.5" />, action: async () => {} },
  ];

  return <BatchGestureTray items={items} actions={actions} />;
}
```
