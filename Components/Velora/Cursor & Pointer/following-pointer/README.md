# Following Pointer

Swaps the cursor for an arrow and a name tag that trail the pointer inside a region.

- **Type:** component
- **Category:** Cursor & Pointer
- **Size:** 1.7 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/following-pointer
- **Registry:** https://velora.colorlib.com/r/following-pointer.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/following-pointer.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/following-pointer
```

## Files

- `following-pointer.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### FollowingPointer
- `label?: React.ReactNode` — Content of the name tag next to the arrow; leave empty for an arrow only
- `color?: string` (default `"var(--brand)"`) — Any CSS colour for the arrow and tag
- `children: React.ReactNode`
- …and every `Omit<React.HTMLAttributes<HTMLDivElement>, "color">` prop

## Accessibility

- Reduced motion: The arrow and tag track the pointer 1:1 with no spring, and appear and hide without a scale or fade.
- Keyboard: Decorative; nothing to operate.
- Screen readers: The arrow and tag are aria-hidden; the wrapped content is read and focused as normal.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import { FollowingPointer } from "@/components/velora/following-pointer";

export default function FollowingPointerDemo() {
  return (
    <FollowingPointer
      label="Maya · Design"
      className="grid h-72 w-full max-w-xl place-items-center rounded-2xl border bg-card bg-[radial-gradient(var(--color-border)_1px,transparent_1px)] bg-size-[18px_18px] shadow-sm"
    >
      <div className="max-w-xs space-y-3 rounded-xl border bg-background/90 p-5 text-center shadow-sm backdrop-blur">
        <p className="text-sm font-medium">Q3 launch board</p>
        <p className="text-sm text-muted-foreground">
          Move your mouse around the canvas to see a teammate&apos;s cursor.
        </p>
        <div className="flex justify-center -space-x-2" aria-hidden>
          {["bg-brand-from", "bg-brand-via", "bg-brand-to"].map((tone) => (
            <span key={tone} className={`size-7 rounded-full ring-2 ring-background ${tone}`} />
          ))}
        </div>
      </div>
    </FollowingPointer>
  );
}
```
