# DownloadButton (`download-button`)

An ink pill that shows a download from start to finish. The icon is a page with a folded corner and an arrow on it; on hover the arrow eases down a touch. A press sets the arrow floating on a slow, even bob while the page fills from the bottom like liquid, its surface rolling gently sideways and rising in step with the progress. A lighter fill sweeps across the button behind a softly waving edge, the label rolls to Downloading and a percentage counts up in uneven bursts the way real downloads do. At the end the arrow settles and shrinks away, the corner gives a little flip, a check draws on the page, the button turns green and the label rolls to Downloaded with the file size. Pressing again resets it.

- **Category:** Buttons
- **Trigger:** press (plus hover). The button is busy while it runs, start and end are announced in a polite live region, and reduced motion keeps the fills but drops the bob and the rolling surface.
- **Engine:** Motion + GSAP
- **npm packages:** @gsap/react, clsx, gsap, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/download-button
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `download-button.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i @gsap/react clsx gsap motion tailwind-merge
```

## Usage

```tsx
import { DownloadButton } from "@/components/download-button";

export default function Page() {
  return (
    <DownloadButton
      size="4.2 MB"
      onDownload={() => fetch("/api/report.pdf").then(saveFile)}
    />
  );
}
```

## Props

| Prop         | Type                    | Default      |                                                                                                        |
| ------------ | ----------------------- | ------------ | ------------------------------------------------------------------------------------------------------ |
| `label`      | `string`                | `"Download"` | Label at rest                                                                                          |
| `size`       | `string`                | `"4.2 MB"`   | File size shown once done                                                                              |
| `duration`   | `number`                | `2.6`        | Seconds the progress takes                                                                             |
| `onDownload` | `() => void \| Promise` |              | Called on press; a promise holds the fill near the end until it settles, a rejection resets the button |
| `className`  | `string`                |              | Size and shape of the button                                                                           |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
