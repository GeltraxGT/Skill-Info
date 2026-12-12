"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight, Zap, Shield, Code } from "lucide-react";
import { Button } from "@/registry/ui/button";
import { DitheredIcon } from "@/components/dithered-icon";

const ComposeDemo = dynamic(
  () =>
    import("@/components/compose/demo").then((m) => ({
      default: m.ComposeDemo,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="h-[300px] w-full max-w-2xl animate-pulse rounded-xl bg-surface" />
    ),
  },
);

const COMPOSE_CARDS = [
  {
    icon: Zap,
    title: "Embed anywhere",
    description:
      "Add a generative UI surface to any React app. One provider, one renderer \u2014 the model streams, your app renders.",
  },
  {
    icon: Shield,
    title: "Type-safe catalog",
    description:
      "Every component is validated against a typed catalog. Agents can only produce UI that compiles and renders correctly.",
  },
  {
    icon: Code,
    title: "Export to code",
    description:
      "One click to copy the generated JSX into your project. No lock-in \u2014 it\u2019s the same components you already use.",
  },
];

export default function ComposeSection() {
  return (
    <>
      {/* Demo */}
      <div className="mb-12 flex justify-center">
        <ComposeDemo sequence="login-form" />
      </div>

      {/* Feature cards */}
      <div className="grid gap-2 sm:grid-cols-3">
        {COMPOSE_CARDS.map((card) => (
          <div
            key={card.title}
            className="flex select-none flex-col gap-3 rounded-lg bg-surface p-5"
          >
            <div className="flex items-center gap-3">
              <DitheredIcon
                seed={card.title}
                grayscale
                size={32}
                className="rounded-lg"
              >
                <card.icon
                  className="size-3.5 text-white drop-shadow-sm"
                  aria-hidden={true}
                />
              </DitheredIcon>
              <h3 className="font-semibold text-foreground">{card.title}</h3>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {card.description}
            </p>
          </div>
        ))}
      </div>

      {/* CTAs */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Button size="lg" render={<Link href="/compose/playground" />}>
          Try the Playground
          <ArrowRight className="ml-2 size-4" />
        </Button>
        <Button
          variant="outline"
          size="lg"
          render={<Link href="/docs/compose" />}
        >
          Read the Docs
        </Button>
      </div>
    </>
  );
}
