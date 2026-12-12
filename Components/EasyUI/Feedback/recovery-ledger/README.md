# Recovery Ledger

An archival audit timeline and state recovery ledger with chronological snapshot markers, diff inspection, and one-click rollback triggers.

_Version history timeline & state recovery ledger_

- **Category:** Feedback
- **Source:** https://easyui.site/components/recovery-ledger
- **Registry:** https://easyui.site/r/recovery-ledger.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/RecoveryLedger.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-24
- **Badges:** Framer Motion, Timeline, Audit Log, Accessible

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/recovery-ledger
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/recovery-ledger.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `recovery-ledger.tsx` | `src/components/ui/RecoveryLedger.tsx` | `components/ui/recovery-ledger.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Chronological version ledger with vertical timeline rail and active head marker
- One-click state rollback action with loading animation feedback
- Expandable code diff viewer and snapshot metadata inspection drawer
- Full keyboard tab access and screen reader timestamp announcements

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `entries` | `LedgerEntry[]` | `` | Array of version history records (id, timestamp, action, description, author, details, restorable) |
| `currentEntryId` | `string` | `undefined` | Active head snapshot identifier |
| `onRestore` | `(id: string) => Promise<void> \| void` | `undefined` | Callback fired on version revert action |
| `onSelect` | `(id: string) => void` | `undefined` | Callback when an entry is clicked |
| `variant` | `'timeline' \| 'compact'` | `'timeline'` | Display format |

## Accessibility

- Accessible timestamps formatted for clear assistive technology reading
- Proper <button> elements with clear action labels
- Contrast compliant with WCAG AA standards

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { useState } from "react";
import { RecoveryLedger } from "@/components/ui/recovery-ledger";

export function Demo() {
  const [currentId, setCurrentId] = useState('v3');
  const entries = [
    { id: 'v3', timestamp: '2m ago', action: 'Schema Migration', description: 'Added tenant_id column to organization tables.', author: 'Alex W.', details: { diff: '+ ALTER TABLE org ADD COLUMN tenant_id UUID;' } },
    { id: 'v2', timestamp: '1h ago', action: 'API Auth Refactor', description: 'Upgraded JWT verification to RS256 algorithm.', author: 'Sarah K.', details: { diff: '- alg: HS256
+ alg: RS256' } },
    { id: 'v1', timestamp: 'Yesterday', action: 'Initial Release', description: 'Base schema initialized in primary region.', author: 'Alex W.' },
  ];

  return (
    <RecoveryLedger
      entries={entries}
      currentEntryId={currentId}
      onRestore={async (id) => setCurrentId(id)}
    />
  );
}
```
