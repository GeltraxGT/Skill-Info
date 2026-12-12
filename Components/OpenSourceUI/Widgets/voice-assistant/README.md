# Voice Assistant (`voice-assistant`)

Animated equalizer bars and a mic button that flip between idle and listening. Builds the voice-AI moment without building the whole assistant.

- **Category:** Widgets
- **Library:** OpenSourceUI by Bidyut Kundu (MIT)
- **Source:** https://github.com/bidyut10/opensourceui/blob/adb50a4b54e8f70c0560a048a72e76b8df59f481/components/widgets/voice-assistant-widget.tsx
- **Live catalog:** https://opensourceui.in/components/voice-assistant
- **Fetched:** 2026-12-12 at commit `adb50a4b54e8f70c0560a048a72e76b8df59f481`
- **npm dependencies:** `lucide-react`
- **Internal imports:** `@/lib/cn`
- **Exports:** `VoiceAssistantWidget`, `VoiceAssistantWidgetProps`

## Install

OpenSourceUI is copy-paste, not a package: copy `voice-assistant-widget.tsx` from this folder into
your project (upstream path `components/widgets/voice-assistant-widget.tsx`), keep `"use client"` if present,
and bring along what it imports — the `cn` helper (`../../_shared/lib/cn.ts`,
backed by `clsx` + `tailwind-merge`), any brand/annotation icons from
`../../_shared/icons/`, and the npm dependencies above. Needs Tailwind CSS v4.

## Usage

```tsx
import { VoiceAssistantWidget } from "@/components/widgets/voice-assistant-widget";

<VoiceAssistantWidget label="Listening…" />
```

## License

MIT, from [bidyut10/opensourceui](https://github.com/bidyut10/opensourceui). See
`../../LICENSE-OpenSourceUI.md`. The `.tsx` file here is the exact upstream
source; keep the license notice with it.
