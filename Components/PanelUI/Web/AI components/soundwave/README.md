# Soundwave (`soundwave`) — PanelUI Web

A voice drawn while an app listens: capsules, bars, a line, a field of dots, spokes round a person, or rings of dots.

- **Category:** AI components
- **Library:** PanelUI Web (`panelui-web@0.21.0`, MIT, Khalid Abdi)
- **Source:** https://github.com/panel-ui/PanelUI/blob/a52e645138fa22ce6eb1d6cc8534208f092e924e/packages/web/src/components/soundwave/index.tsx
- **Fetched:** 2026-12-12 at commit `a52e645138fa22ce6eb1d6cc8534208f092e924e`
- **npm dependencies:** `@base-ui/react`, `tailwind-variants`
- **Internal imports:** none
- **Exports:** `AudioLevelOptions`, `MicrophoneControls`, `MicrophoneStatus`, `Soundwave`, `SoundwaveCenter`, `SoundwaveCenterProps`, `SoundwaveColor`, `SoundwaveProps`, `SoundwaveSource`, `SoundwaveState`, `SoundwaveVariant`, `UseMicrophoneOptions`, `useAudioLevel`, `useMicrophone`

## Install

With the shadcn CLI (documented as text; not run by the pull script):

```bash
npx shadcn@latest add @panelui/soundwave
```

Or from npm as `panelui-web/soundwave`, or copy this folder into your project and resolve sibling/shared imports (`../../_shared/lib/cn.ts` backs the `cn` helper).

## Usage

```tsx
import { Soundwave } from "@/components/panelui/soundwave"
```

```tsx
const mic = useMicrophone()

<Soundwave variant="dots" source={mic.stream} />
<Button onClick={mic.toggle}>{mic.active ? 'Stop' : 'Speak'}</Button>

<Soundwave variant="radial" state="speaking">
  <Soundwave.Center>
    <Avatar name="Khalid Abdi" size="xl" />
  </Soundwave.Center>
</Soundwave>
```

Full props, variants and notes: see `reference.md` in this folder (the exact
upstream component reference).

## License

MIT, from [panel-ui/PanelUI](https://github.com/panel-ui/PanelUI). See
`../../../LICENSE-PanelUI.md`. The source files here are exact upstream copies;
keep the license notice with them.
