# ToastStack (`toast-stack`)

Notifications gathered in a neat stack in the middle of their container instead of a screen corner. The newest sits in front and up to two older ones peek out behind it, smaller and quieter. A new toast rises in from below out of a blur and its icon plays (the check draws, the badge shakes, the bin lid lifts) while the rest step back. Hover or focus the stack and it fans open into a list, pausing every timer; leave and it folds back. Swipe a toast left or right and it tilts and fades with your finger, then flies off past a threshold or springs back; the close button works too. Timed toasts show a thin line that runs down along their foot. A row of pills below adds sample toasts, Undo on a delete brings back a Restored toast, and Clear all sweeps them away one after another.

- **Category:** Feedback
- **Trigger:** drag (plus hover and press). Each toast is a focusable status with a Dismiss button; Delete or Backspace dismisses a focused toast and Escape folds the stack. New toasts are announced politely. Reduced motion keeps the states without movement.
- **Engine:** Motion
- **npm packages:** clsx, motion, tailwind-merge
- **Source:** https://motion-brew.com/components/toast-stack
- **Fetched:** 2026-12-12 via the Motion Brew MCP server (`get_component`, files="single")

## Install

Copy `toast-stack.tsx` from this folder into your project's components folder. It is one self-contained file: its animated icons and the `cn()` helper are inside. Needs React 18 or 19 and Tailwind CSS v4.

Install its packages (as documented by Motion Brew):

```bash
npm i clsx motion tailwind-merge
```

## Usage

```tsx
import { useRef } from "react";
import { ToastStack, type ToastStackHandle } from "@/components/toast-stack";

export default function Workspace() {
  const toasts = useRef<ToastStackHandle>(null);
  const save = async () => {
    await saveSettings();
    toasts.current?.push({
      kind: "success",
      title: "Changes saved",
      description: "Your workspace settings are live.",
    });
  };
  return (
    <div className="grid place-items-center">
      <ToastStack ref={toasts} initial={[]} triggers={false} />
      <button onClick={save}>Save</button>
    </div>
  );
}
```

## Props

| Prop        | Type                               | Default         |                                                   |
| ----------- | ---------------------------------- | --------------- | ------------------------------------------------- |
| `initial`   | `ToastItem[]`                      | three samples   | Toasts shown at the start, oldest first; they stay |
| `duration`  | `number`                           | `6000`          | Default time on screen in ms; `0` keeps toasts    |
| `visible`   | `number`                           | `3`             | Toasts the folded stack shows                     |
| `triggers`  | `boolean`                          | `true`          | Row of sample buttons under the stack             |
| `onDismiss` | `(toast) => void`                  |                 | Called when a toast leaves                        |
| `className` | `string`                           |                 | Placement                                         |

A `ToastItem` is `{ kind: "success" | "warning" | "error" | "info"; title; description?; action?: { label; onClick? }; duration? }`. The ref gives `push(toast)`, `dismiss(id)` and `clear()`.

## License

MIT License, Copyright (c) 2026 Md Eftakher (Motion Brew). Keep the license notice at the top of the `.tsx` file. Sample images in the file are Unsplash placeholders from the demo; replace them with your own through props.
