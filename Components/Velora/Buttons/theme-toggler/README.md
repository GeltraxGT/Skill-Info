# Theme Toggler

Wipes the new theme in as a circle using View Transitions.

- **Type:** component
- **Category:** Buttons
- **Size:** 1.2 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/theme-toggler
- **Registry:** https://velora.colorlib.com/r/theme-toggler.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/theme-toggler.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/theme-toggler
```

## Files

- `theme-toggler.tsx`

## Dependencies

- npm: none
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### ThemeToggler
- `isDark: boolean` — Current theme; drives the icon and the accessible label
- `onToggle: () => void` — Apply the theme change. Called inside a View Transition when supported.
- `className?: string`

## Accessibility

- Reduced motion: The circular View Transition wipe is skipped and the theme switches instantly.
- Keyboard: A native <button type="button">: Enter or Space toggle the theme, with a visible focus-visible outline.
- Screen readers: Named by an aria-label describing the action ("Switch to light theme" or "Switch to dark theme") that updates after each toggle; the icon is aria-hidden.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

import { ThemeToggler } from "@/components/velora/theme-toggler";

const noop = () => () => {};

export default function ThemeTogglerDemo() {
  const { resolvedTheme, setTheme } = useTheme();
  // The theme is unknown on the server; match its markup until hydrated.
  const hydrated = useSyncExternalStore(noop, () => true, () => false);
  const isDark = hydrated && resolvedTheme === "dark";

  return (
    <div className="flex flex-col items-center gap-3">
      <ThemeToggler
        isDark={isDark}
        onToggle={() => setTheme(isDark ? "light" : "dark")}
      />
      <p className="text-sm text-muted-foreground">
        Wipes the theme in from the button
      </p>
    </div>
  );
}
```
