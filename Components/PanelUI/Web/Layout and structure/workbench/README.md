# Workbench (`workbench`) — PanelUI Web

The frame of an editor: a canvas with the work on it, a toolbar over it, an inspector beside it and a timeline under it.

- **Category:** Layout and structure
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/workbench/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** `../sheet`
- **Exports:** `Workbench`, `WorkbenchArtboard`, `WorkbenchArtboardProps`, `WorkbenchBar`, `WorkbenchBarProps`, `WorkbenchCanvas`, `WorkbenchCanvasProps`, `WorkbenchInspector`, `WorkbenchInspectorProps`, `WorkbenchInspectorTrigger`, `WorkbenchInspectorTriggerProps`, `WorkbenchProps`, `WorkbenchSidebar`, `WorkbenchSidebarProps`, `WorkbenchTimeline`, `WorkbenchTimelineProps`, `useWorkbench`, `workbenchVariants`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/workbench
```

Or from npm as `panelui-web/workbench`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Workbench } from "@/components/panelui/workbench"
```

```tsx
<Workbench className="h-dvh">
  <Workbench.Bar>
    <Toolbar>…</Toolbar>
  </Workbench.Bar>
  <Workbench.Canvas>
    <Workbench.Artboard aspect="16 / 10">…</Workbench.Artboard>
  </Workbench.Canvas>
  <Workbench.Inspector>
    <Inspector>…</Inspector>
  </Workbench.Inspector>
  <Workbench.Timeline>
    <Timeline duration={130}>…</Timeline>
  </Workbench.Timeline>
</Workbench>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
