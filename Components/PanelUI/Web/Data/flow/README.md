# Flow (`flow`) — PanelUI Web

A canvas of nodes joined by edges, that you pan, zoom and rearrange.

- **Category:** Data
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/flow/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** `./flow-paths`
- **Exports:** `Flow`, `FlowBackground`, `FlowBackgroundProps`, `FlowCaption`, `FlowCaptionProps`, `FlowColor`, `FlowConnection`, `FlowControls`, `FlowControlsProps`, `FlowEdge`, `FlowEdgeProps`, `FlowEdgeVariant`, `FlowEndpoint`, `FlowEndpointReference`, `FlowGroup`, `FlowGroupItem`, `FlowGroupItemProps`, `FlowGroupProps`, `FlowHandle`, `FlowHandleProps`, `FlowMiniMap`, `FlowMiniMapProps`, `FlowNode`, `FlowNodeAction`, `FlowNodeActionProps`, `FlowNodeBadge`, `FlowNodeBadgeProps`, `FlowNodeContent`, `FlowNodeContentProps`, `FlowNodeDescription`, `FlowNodeDescriptionProps`, `FlowNodeHeader`, `FlowNodeHeaderProps`, `FlowNodeIcon`, `FlowNodeIconProps`, `FlowNodePosition`, `FlowNodeProps`, `FlowNodeTitle`, `FlowNodeTitleProps`, `FlowProps`, `FlowViewport`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/flow
```

Or from npm as `panelui-web/flow`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Flow } from "@/components/panelui/flow"
```

```tsx
<Flow fitViewOnMount>
  <Flow.Background />
  <Flow.Node id="draft" position={{ x: 40, y: 20 }}>
    <Flow.NodeContent>
      <Flow.NodeTitle>Draft</Flow.NodeTitle>
    </Flow.NodeContent>
  </Flow.Node>
  <Flow.Node id="edit" position={{ x: 40, y: 150 }}>
    <Flow.NodeContent>
      <Flow.NodeTitle>Edit</Flow.NodeTitle>
      <Flow.NodeDescription>Two rounds</Flow.NodeDescription>
    </Flow.NodeContent>
  </Flow.Node>
  <Flow.Edge from="draft" to="edit" arrow />
  <Flow.Controls />
</Flow>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
