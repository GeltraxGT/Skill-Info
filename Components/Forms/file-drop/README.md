# FileDrop (`file-drop`)

A white upload card with a drag and drop zone. Drag files over it and the dashed border starts marching, the zone swells a touch, the cloud lifts and the line rolls to "Release to upload". Drop them and a ripple spreads from where they fell while the cloud gulps them down, then the files slide into the list one after another. Each thumbnail develops like a photo, blurred and grey at first and sharpening as it uploads, while a slider runs along its track: an ink fill with a light sheen gliding through it and a round knob riding its tip, beside a rolling percent. Meanwhile a thin arc circles the cloud and the zone counts the files in flight. When a file finishes the track tucks away, a soft green wash sweeps the row, a faint green glow rises from the bottom of the card to about halfway and fades, the thumbnail pops and a green check draws itself. Hover a finished row and the check turns into a bin; on touch screens the check settles into a quiet gray bin after it plays, so a tap deletes. Deleting breaks the row: a hairline crack draws down it, it shivers, and the two halves and a few small flakes fly free with a little physics, pushed outward and up with a spin, falling under gravity, lifting a shadow and fading, while the list closes the gap. Files of the wrong type or too large shake and say why. Images dragged in from another web page are fetched into files too.

- **Category:** Forms
- **Trigger:** drag (plus press). The zone is a keyboard button (Enter or Space opens the file picker) and each row has a labelled cancel or remove button. Reduced motion keeps every state without movement.
- **Engine:** Motion + GSAP
- **npm packages:** clsx, gsap, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/file-drop
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `file-drop.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx gsap motion tailwind-merge
```

## Usage

```tsx
import { FileDrop } from "@/components/file-drop";

// Report progress from 0 to 1; the slider follows it.
const upload = (file: File, progress: (p: number) => void) =>
  new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.upload.onprogress = (e) => progress(e.loaded / e.total);
    xhr.onload = () => resolve();
    xhr.onerror = reject;
    xhr.open("POST", "/api/upload");
    xhr.send(file);
  });

export default function Settings() {
  return <FileDrop upload={upload} />;
}
```

A ref gives `add(files)`, to add files picked or dragged from somewhere else.

## Props

| Prop         | Type                                               | Default              |                                        |
| ------------ | -------------------------------------------------- | -------------------- | -------------------------------------- |
| `accept`     | `string[]`                                         | PNG, JPEG, GIF       | Accepted MIME types                    |
| `maxSize`    | `number`                                           | 10 MB                | Largest file in bytes                  |
| `upload`     | `(file, progress: (p: number) => void) => Promise` | a simulated upload   | Your upload, reporting 0 to 1          |
| `onUploaded` | `(file: File) => void`                             |                      | Called as each file finishes           |
| `className`  | `string`                                           |                      | Placement                              |

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
