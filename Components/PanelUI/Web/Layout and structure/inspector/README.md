# Inspector (`inspector`) — PanelUI Web

The settings panel beside an editor's canvas: a rail of icons, each opening a page of titled sections.

- **Category:** Layout and structure
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/inspector/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `Inspector`, `InspectorPage`, `InspectorPageProps`, `InspectorPanel`, `InspectorPanelProps`, `InspectorProps`, `InspectorRail`, `InspectorRailProps`, `InspectorRailSeparator`, `InspectorRailSeparatorProps`, `InspectorSection`, `InspectorSectionAction`, `InspectorSectionActionProps`, `InspectorSectionContent`, `InspectorSectionContentProps`, `InspectorSectionProps`, `InspectorSectionTitle`, `InspectorSectionTitleProps`, `InspectorSeparator`, `InspectorSeparatorProps`, `InspectorTab`, `InspectorTabProps`, `inspectorVariants`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/inspector
```

Or from npm as `panelui-web/inspector`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Inspector } from "@/components/panelui/inspector"
```

```tsx
<Inspector defaultValue="pointer">
  <Inspector.Rail>
    <Inspector.Tab value="pointer" label="Pointer">
      <MousePointer2Icon />
    </Inspector.Tab>
    <Inspector.Tab value="audio" label="Audio">
      <Volume2Icon />
    </Inspector.Tab>
  </Inspector.Rail>
  <Inspector.Panel className="h-[30rem]">
    <Inspector.Page value="pointer">
      <Inspector.Section>
        <Inspector.SectionTitle>Click sound</Inspector.SectionTitle>
        <Inspector.SectionAction>
          <Switch size="sm" label="Click sound" />
        </Inspector.SectionAction>
        <Inspector.SectionContent>
          <Slider label="Volume" defaultValue={40} />
        </Inspector.SectionContent>
      </Inspector.Section>
    </Inspector.Page>
    <Inspector.Page value="audio">…</Inspector.Page>
  </Inspector.Panel>
</Inspector>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
