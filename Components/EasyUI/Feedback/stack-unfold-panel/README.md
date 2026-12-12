# Stack Unfold Panel

A vertically stacked card deck that unfolds progressively with spring physics, shifting adjacent panels with zero layout jank.

_Progressive disclosure card stack with spring height animation_

- **Category:** Feedback
- **Source:** https://easyui.site/components/stack-unfold-panel
- **Registry:** https://easyui.site/r/stack-unfold-panel.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/StackUnfoldPanel.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-24
- **Badges:** Framer Motion, Spring Physics, Accordion, Accessible

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/stack-unfold-panel
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/stack-unfold-panel.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `stack-unfold-panel.tsx` | `src/components/ui/StackUnfoldPanel.tsx` | `components/ui/stack-unfold-panel.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Progressive vertical expansion with GPU-accelerated height calculation
- Automatic single-card accordion mode or multi-card unfolding
- Rotating chevron indicators with smooth 180-degree spring flip
- Full accessibility with aria-expanded, aria-controls, and keyboard triggers

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `cards` | `StackCard[]` | `` | Array of card items (id, title, subtitle, content, badge) |
| `expandedIds` | `string[]` | `undefined` | Controlled array of opened card IDs |
| `onExpandedChange` | `(ids: string[]) => void` | `undefined` | Expansion event callback |
| `allowMultiple` | `boolean` | `false` | Allows simultaneous expansion of multiple cards |
| `variant` | `'default' \| 'minimal'` | `'default'` | Bordered card or minimal underline layout |

## Accessibility

- Interactive header buttons with aria-expanded and aria-controls
- Tab key navigable with Space and Enter expansion toggles
- Compliant with WCAG AA contrast guidelines

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { StackUnfoldPanel } from "@/components/ui/stack-unfold-panel";

export function Demo() {
  return (
    <StackUnfoldPanel
      cards={[
        { id: '1', title: 'Global Edge Runtime', subtitle: 'v2.4.0 Engine', content: 'Distributed across 320+ edge point-of-presence regions with instant failover.' },
        { id: '2', title: 'Zero-Copy Serialization', subtitle: 'Binary Protocol', content: 'High-speed Protobuf and FlatBuffers compression with minimal CPU overhead.' },
        { id: '3', title: 'Automated CI Verification', subtitle: 'GitHub Actions', content: 'Continuous testing and schema verification on every pull request.' },
      ]}
    />
  );
}
```
