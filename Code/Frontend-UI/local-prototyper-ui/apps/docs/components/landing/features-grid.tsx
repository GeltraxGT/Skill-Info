"use client";

import {
  CircleCheck,
  Terminal,
  Paintbrush,
  AccessibilityIcon,
  Brain,
  Orbit,
} from "lucide-react";
import AnimatedBackground from "@/components/animated-background";
import { DitheredIcon } from "@/components/dithered-icon";
import type { LucideIcon } from "lucide-react";

const FEATURES: Array<{
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
}> = [
  {
    id: 1,
    title: "Typed component catalog",
    description:
      "Agents get structured MCP access to every component. Type-safe generation means what agents build actually renders.",
    icon: Brain,
  },
  {
    id: 2,
    title: "Copy-paste ownership",
    description:
      "Components are files you copy into your project. No runtime dependency, no lock-in. Read the source, change anything.",
    icon: Terminal,
  },
  {
    id: 3,
    title: "OKLCH design tokens",
    description:
      "Perceptually uniform colors with role-based surfaces. One set of tokens controls everything — agents can theme in real time.",
    icon: Paintbrush,
  },
  {
    id: 4,
    title: "Base UI native",
    description:
      "Built on the successor to Radix. WCAG 2.1 AA, keyboard navigation, and ARIA are structural — not bolted on.",
    icon: AccessibilityIcon,
  },
  {
    id: 5,
    title: "CLI & shadcn compatible",
    description:
      "One command to set up. Works with the shadcn CLI. Full --json mode for agent-driven workflows.",
    icon: CircleCheck,
  },
  {
    id: 6,
    title: "CSS-first animation",
    description:
      "Signature easing curves and micro-interactions with no JS runtime. Agents include animations automatically.",
    icon: Orbit,
  },
];

export default function FeaturesGrid() {
  return (
    <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
      <AnimatedBackground
        className="rounded-lg bg-surface-secondary"
        enableHover
      >
        {FEATURES.map((item) => (
          <div key={item.id} data-id={`feature-${item.id}`}>
            <div className="flex select-none flex-col gap-3 p-5">
              <div className="flex items-center gap-3">
                <DitheredIcon
                  seed={item.title}
                  grayscale
                  size={32}
                  className="rounded-lg"
                >
                  <item.icon
                    className="size-3.5 text-white drop-shadow-sm"
                    aria-hidden={true}
                  />
                </DitheredIcon>
                <h3 className="font-semibold text-foreground">{item.title}</h3>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </AnimatedBackground>
    </div>
  );
}
