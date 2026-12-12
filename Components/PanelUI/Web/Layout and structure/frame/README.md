# Frame (`frame`) — PanelUI Web

A panel of rows set into a tray, with the tray's top strip carrying the title.

- **Category:** Layout and structure
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/frame/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `Frame`, `FrameAction`, `FrameActionProps`, `FrameActions`, `FrameActionsProps`, `FrameContent`, `FrameContentProps`, `FrameDescription`, `FrameDescriptionProps`, `FrameFooter`, `FrameFooterProps`, `FrameHeader`, `FrameHeaderProps`, `FrameMedia`, `FrameMediaProps`, `FramePanel`, `FramePanelProps`, `FrameProps`, `FrameRow`, `FrameRowProps`, `FrameSection`, `FrameSectionProps`, `FrameTitle`, `FrameTitleProps`, `FrameVariant`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/frame
```

Or from npm as `panelui-web/frame`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Frame } from "@/components/panelui/frame"
```

```tsx
<Frame>
  <Frame.Header>
    <Frame.Title>Deploys</Frame.Title>
    <Frame.Action>Last 24 hours</Frame.Action>
  </Frame.Header>
  <Frame.Panel>
    <Frame.Row>
      <Frame.Media><RocketIcon /></Frame.Media>
      <Frame.Content>
        <Frame.Title as="p">main · a41c2e9</Frame.Title>
        <Frame.Description>Production · 2 minutes ago</Frame.Description>
      </Frame.Content>
      <Frame.Actions><Badge>Ready</Badge></Frame.Actions>
    </Frame.Row>
  </Frame.Panel>
</Frame>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
