# Animated File Upload

A minimal, physical drag-and-drop file uploader with smooth drop reaction, independent file upload tracking, progressive state morphing, and accessible retry flows.

_Physical drag-and-drop file uploader with per-file progress morphing_

- **Category:** Forms
- **Source:** https://easyui.site/components/animated-file-upload
- **Registry:** https://easyui.site/r/animated-file-upload.json
- **GitHub:** https://github.com/Surajmaurya1/easyui/blob/main/src/components/ui/AnimatedFileUpload.tsx
- **License:** MIT (see `../../LICENSE-EasyUI.md`)
- **Added upstream:** 2026-08-21
- **Badges:** Drag & Drop, Forms, Spring Physics

## Install

```bash
npx shadcn@latest add Surajmaurya1/easyui/animated-file-upload
```

Or via the registry URL:

```bash
npx shadcn@latest add https://easyui.site/r/animated-file-upload.json
```

## Files

| Local file | Upstream path | Installs to | Type |
|---|---|---|---|
| `animated-file-upload.tsx` | `src/components/ui/AnimatedFileUpload.tsx` | `components/ui/animated-file-upload.tsx` | registry:ui |
| `utils.ts` | `src/lib/utils.ts` | `lib/utils.ts` | registry:lib |
| `motion-tokens.ts` | `src/lib/motion-tokens.ts` | `lib/motion-tokens.ts` | registry:lib |

## Dependencies

- npm: `framer-motion`, `lucide-react`
- Assumes a shadcn/ui project (Tailwind CSS, `@/lib/utils` `cn()` helper); shared lib files the registry installs alongside are included above.

## Features

- Subtle physical dropzone scaling and border reaction without exaggerated AI glow
- Automatic mime-type detection and contextual file icon attribution
- Multi-file queue management with independent Uploading → Processing → Complete stages
- Self-morphing progress bar into checkmark state with non-aggressive error recovery
- Customizable file constraints (maxSize, maxFiles, accept) with accessible screen reader labels

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `multiple` | `boolean` | `true` | Allow multiple files selection and upload |
| `accept` | `string \| string[]` | `undefined` | Accepted MIME types or file extensions (e.g. image/*, .pdf) |
| `maxSize` | `number` | `26214400 (25MB)` | Maximum file size in bytes |
| `maxFiles` | `number` | `10` | Maximum number of concurrent files in list |
| `dropTitle` | `string` | `'Drop files here'` | Primary drop target heading |
| `dropSubtitle` | `string` | `'or browse from your device'` | Secondary call-to-action text |
| `variant` | `'standard' \| 'compact'` | `'standard'` | Display density mode |
| `disabled` | `boolean` | `false` | Disables all interactions and file picking |
| `onFilesSelected` | `(files: File[]) => void` | `undefined` | Callback triggered when files are chosen |
| `onUploadComplete` | `(file: UploadFileItem) => void` | `undefined` | Callback fired on successful upload completion |
| `uploadHandler` | `(file, onProgress) => Promise<void>` | `undefined` | Custom async upload handler returning a promise |

## Accessibility

- Keyboard accessible dropzone triggerable via Enter or Space key
- Hidden semantic file input accessible to assistive technologies
- Aria-live announcements for file upload progression, completion, and error states
- Respects prefers-reduced-motion with instant state changes

## Example

Upstream `usageCode` from the component's meta file:

```tsx
import { AnimatedFileUpload } from "@/components/ui/animated-file-upload";

export function Demo() {
  return (
    <div className="max-w-md mx-auto p-4">
      <AnimatedFileUpload
        multiple
        maxSize={10 * 1024 * 1024}
        accept="image/*,application/pdf"
        onFilesSelected={(files) => console.log('Selected:', files)}
        onUploadComplete={(file) => console.log('Uploaded:', file.name)}
      />
    </div>
  );
}
```
