# Animated Beam

Draws an animated connection between any two elements.

- **Type:** component
- **Category:** Effects
- **Size:** 1.5 KB gzipped (upstream figure)
- **Source:** https://velora.colorlib.com/components/animated-beam
- **Registry:** https://velora.colorlib.com/r/animated-beam.json
- **License:** MIT (see `../../LICENSE-Velora.md`)

## Install

```bash
npx shadcn@latest add https://velora.colorlib.com/r/animated-beam.json
```

Or, with the `@velora` registry namespace configured in `components.json`:

```bash
npx shadcn@latest add @velora/animated-beam
```

## Files

- `animated-beam.tsx`

## Dependencies

- npm: `motion`
- shadcn/ui primitives / helpers: `utils`
- Assumes a shadcn/ui project (Tailwind CSS v4, `@/lib/utils` `cn()` helper).

## Props

#### AnimatedBeam
- `containerRef: RefObject<HTMLElement | null>`
- `fromRef: RefObject<HTMLElement | null>`
- `toRef: RefObject<HTMLElement | null>`
- `curvature?: number` (default `0`) — Vertical bend of the beam in px (positive bends up)
- `reverse?: boolean` (default `false`)
- `duration?: number` (default `5`)
- `delay?: number` (default `0`)
- `pathWidth?: number` (default `2`)
- `pathOpacity?: number` (default `0.15`)
- `gradientStartColor?: string` (default `"#8b5cf6"`)
- `gradientStopColor?: string` (default `"#22d3ee"`)
- `className?: string`

## Accessibility

- Reduced motion: The pulse stops; each connection shows a still gradient stroke along the full path.
- Keyboard: Decorative; nothing to operate.
- Screen readers: Decorative; the svg is aria-hidden.

## Example

Upstream example from Velora's `llms-full.txt`:

```tsx
"use client";

import { useRef, type Ref } from "react";
import {
  BoxIcon,
  CloudIcon,
  CodeIcon,
  DatabaseIcon,
  MailIcon,
  SparklesIcon,
  WalletIcon,
} from "lucide-react";

import { AnimatedBeam } from "@/components/velora/animated-beam";
import { cn } from "@/lib/utils";

function Node({
  ref,
  className,
  children,
}: {
  ref?: Ref<HTMLDivElement>;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      ref={ref}
      className={cn(
        "z-10 flex size-13 items-center justify-center rounded-full border bg-card shadow-lg [&_svg]:size-5",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Six service nodes beaming into a central hub. */
export default function AnimatedBeamDemo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const left1 = useRef<HTMLDivElement>(null);
  const left2 = useRef<HTMLDivElement>(null);
  const left3 = useRef<HTMLDivElement>(null);
  const right1 = useRef<HTMLDivElement>(null);
  const right2 = useRef<HTMLDivElement>(null);
  const right3 = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef}
      className="relative flex h-80 w-full items-center justify-between px-2 sm:px-8"
    >
      <div className="flex h-full flex-col justify-between py-6">
        <Node ref={left1}>
          <DatabaseIcon className="text-muted-foreground" />
        </Node>
        <Node ref={left2}>
          <CodeIcon className="text-muted-foreground" />
        </Node>
        <Node ref={left3}>
          <CloudIcon className="text-muted-foreground" />
        </Node>
      </div>

      <Node
        ref={centerRef}
        className="size-18 border-primary/40 bg-primary/10 shadow-primary/20 [&_svg]:size-8"
      >
        <SparklesIcon className="text-primary" />
      </Node>

      <div className="flex h-full flex-col justify-between py-6">
        <Node ref={right1}>
          <MailIcon className="text-muted-foreground" />
        </Node>
        <Node ref={right2}>
          <WalletIcon className="text-muted-foreground" />
        </Node>
        <Node ref={right3}>
          <BoxIcon className="text-muted-foreground" />
        </Node>
      </div>

      <AnimatedBeam
        containerRef={containerRef}
        fromRef={left1}
        toRef={centerRef}
        curvature={-60}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={left2}
        toRef={centerRef}
        delay={1}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={left3}
        toRef={centerRef}
        curvature={60}
        delay={2}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={right1}
        toRef={centerRef}
        curvature={-60}
        reverse
        delay={0.5}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={right2}
        toRef={centerRef}
        reverse
        delay={1.5}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={right3}
        toRef={centerRef}
        curvature={60}
        reverse
        delay={2.5}
      />
    </div>
  );
}
```
