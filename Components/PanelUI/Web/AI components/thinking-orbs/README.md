# Thinking Orbs (`thinking-orbs`) — PanelUI Web

A swarm of dots that takes a different shape for each thing an agent is doing.

- **Category:** AI components
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/thinking-orbs/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** `./orbs`
- **Exports:** `ThinkingOrbs`, `ThinkingOrbsAgent`, `ThinkingOrbsFinish`, `ThinkingOrbsLabel`, `ThinkingOrbsLabelProps`, `ThinkingOrbsProps`, `ThinkingOrbsRelay`, `ThinkingOrbsRelayProps`, `ThinkingOrbsState`, `ThinkingOrbsTone`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/thinking-orbs
```

Or from npm as `panelui-web/thinking-orbs`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Thinking Orbs } from "@/components/panelui/thinking-orbs"
```

```tsx
<ThinkingOrbs state="searching" />

<ThinkingOrbs state="reading" size={24}>
  <ThinkingOrbs.Label>Reading 6 release notes</ThinkingOrbs.Label>
</ThinkingOrbs>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
