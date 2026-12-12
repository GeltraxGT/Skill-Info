# Timeline (`timeline`) — PanelUI Web

Time laid out left to right: tracks of clips under a ruler, with a playhead.

- **Category:** Media and motion
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/timeline/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** `../slider`
- **Exports:** `Timeline`, `TimelineClip`, `TimelineClipLabel`, `TimelineClipLabelProps`, `TimelineClipProps`, `TimelineClipVariant`, `TimelineColor`, `TimelineHeader`, `TimelineHeaderProps`, `TimelinePlayhead`, `TimelinePlayheadProps`, `TimelineProps`, `TimelineRuler`, `TimelineRulerProps`, `TimelineTime`, `TimelineTimeProps`, `TimelineTrack`, `TimelineTrackProps`, `TimelineTrackSize`, `TimelineViewport`, `TimelineViewportProps`, `TimelineWaveform`, `TimelineWaveformProps`, `TimelineZoom`, `TimelineZoomProps`, `formatTime`, `rulerStep`, `timelineVariants`, `useTimeline`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/timeline
```

Or from npm as `panelui-web/timeline`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Timeline } from "@/components/panelui/timeline"
```

```tsx
<Timeline duration={140} defaultZoom={7}>
  <Timeline.Header>
    <Timeline.Time />
    <Timeline.Zoom />
  </Timeline.Header>
  <Timeline.Viewport>
    <Timeline.Ruler />
    <Timeline.Track label="Zooms">
      <Timeline.Clip color="chart-2" start={zoom.start} end={zoom.end} onChange={setZoom} />
    </Timeline.Track>
    <Timeline.Track size="lg" label="Recording">
      <Timeline.Clip color="info" start={0} end={128}>
        <Timeline.Waveform peaks={peaks} />
        <Timeline.ClipLabel>Take 3</Timeline.ClipLabel>
      </Timeline.Clip>
    </Timeline.Track>
    <Timeline.Playhead />
  </Timeline.Viewport>
</Timeline>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
