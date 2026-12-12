# Animated Modal

Native dialog whose panel springs in with a tilt over a blurred backdrop.

- **Type:** component
- **Category:** Overlays
- **Size:** 3.0 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/animated-modal
- **Registry:** https://velora.colorlib.com/r/animated-modal.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/animated-modal.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/animated-modal
```

## Files

- `animated-modal.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### Modal
- `open?: boolean` — Controlled open state
- `defaultOpen?: boolean` (default `false`) — Initial open state when uncontrolled
- `onOpenChange?: (open: boolean) => void` — Called whenever the modal asks to open or close
- `children: React.ReactNode` — ModalTrigger, ModalContent and anything else

#### ModalTrigger
- …and every `React.ButtonHTMLAttributes<HTMLButtonElement>` prop

#### ModalContent
- `title?: React.ReactNode` — Heading rendered at the top; it becomes the dialog's accessible name
- `description?: React.ReactNode` — Supporting text under the title, announced as the dialog's description
- `showCloseButton?: boolean` (default `true`) — Show the × button in the top-right corner
- …and every `Omit<React.HTMLAttributes<HTMLDivElement>, "title" | MotionConflicts>` prop

#### ModalFooter
- …and every `React.HTMLAttributes<HTMLDivElement>` prop

#### ModalClose
- …and every `React.ButtonHTMLAttributes<HTMLButtonElement>` prop

## Accessibility

- Reduced motion: The spring, scale and tilt are dropped; the panel and backdrop fade in and out over 150–200ms.
- Keyboard: The trigger is a native button. Opening moves focus into the dialog and Tab stays inside it (native showModal); Escape, the × button and ModalClose close it, and focus returns to the element that opened it.
- Screen readers: A native modal <dialog> named by its title (or aria-labelledby) and described by its description; the page behind is inert while it is open.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
import {
  Modal,
  ModalClose,
  ModalContent,
  ModalFooter,
  ModalTrigger,
} from "@/components/velora/animated-modal";

export default function AnimatedModalDemo() {
  return (
    <Modal>
      <ModalTrigger>Invite teammates</ModalTrigger>
      <ModalContent
        title="Invite your team"
        description="Teammates get access to every project in this workspace."
      >
        <div className="space-y-4 px-6 py-5">
          <label className="block space-y-1.5 text-sm font-medium">
            <span>Email addresses</span>
            <input
              type="email"
              multiple
              placeholder="ada@studio.dev, grace@studio.dev"
              className="h-10 w-full rounded-lg border bg-background px-3 text-sm font-normal outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>
          <label className="block space-y-1.5 text-sm font-medium">
            <span>Role</span>
            <select className="h-10 w-full rounded-lg border bg-background px-3 text-sm font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <option>Editor</option>
              <option>Viewer</option>
              <option>Admin</option>
            </select>
          </label>
        </div>
        <ModalFooter>
          <ModalClose>Cancel</ModalClose>
          <ModalClose className="border-transparent bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground">
            Send invites
          </ModalClose>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
```
