# Code Block

Code panel with tabs, line numbers, highlighted lines and a copy button.

- **Type:** component
- **Category:** Mockups
- **Size:** 2.9 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/code-block
- **Registry:** https://velora.colorlib.com/r/code-block.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/code-block.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/code-block
```

## Files

- `code-block.tsx`

## Dependencies

- npm: `lucide-react`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### CodeBlock
- `code?: string` (default `""`) — Source to show (ignored when `tabs` is set)
- `language?: string` (default `"tsx"`) — Language for highlighting: tsx, ts, jsx, js, css, bash, json
- `filename?: string` — File name shown in the header and used as the code region's label
- `tabs?: CodeFile[]` — Several files, shown as tabs
- `highlightLines?: number[]` (default `[]`) — 1-based line numbers to highlight
- `lineNumbers?: boolean` (default `true`) — Show the line-number gutter
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

## Accessibility

- Reduced motion: Nothing animates, so there is no reduced-motion difference; the copy icon swaps to a check mark instantly.
- Keyboard: The code area is focusable and scrolls with the arrow keys. With tabs, the tab list is one Tab stop: Left/Right arrows, Home and End switch files. The copy button is a native button.
- Screen readers: The code region is labelled with the file name, line numbers are aria-hidden, tabs use tablist/tab/tabpanel roles, and a status region announces "Copied to clipboard".

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { CodeBlock } from "@/components/velora/code-block";

const code = `import { useState } from "react";

// A counter that remembers its last value
export function Counter({ start = 0 }: { start?: number }) {
  const [count, setCount] = useState(start);
  const label = \`Clicked \${count} times\`;

  return (
    <button type="button" onClick={() => setCount(count + 1)}>
      {label}
    </button>
  );
}`;

export default function CodeBlockDemo() {
  return (
    <CodeBlock
      filename="counter.tsx"
      language="tsx"
      code={code}
      highlightLines={[5, 9]}
      className="w-full max-w-2xl"
    />
  );
}
```
