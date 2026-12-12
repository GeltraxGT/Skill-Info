import type { Metadata } from "next";
import Link from "next/link";
import { Brain, Cpu, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { DitheredIcon } from "@/components/dithered-icon";
import { skills } from "./data";
import { SkillCard } from "./components/skill-card";
import { InstallTerminal } from "./components/install-terminal";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Skills",
  description:
    "One install gives your AI assistant full knowledge of Prototyper UI components, tokens, and animation patterns.",
  path: "/skills",
});

export default function SkillsPage() {
  // Both skills share the same install methods — use the first skill's
  const installMethods = skills[0].installMethods;

  return (
    <div className="min-h-screen bg-background">
      <Header borderOnScroll />

      {/* Title area */}
      <div className="flex flex-col items-center px-6 pt-12 pb-2 text-center md:pt-16 md:pb-4">
        <div className="mb-4 flex items-center justify-center">
          <DitheredIcon
            seed="skills"
            grayscale
            size={40}
            className="rounded-xl"
          >
            <Brain
              className="size-4.5 text-white drop-shadow-sm"
              aria-hidden="true"
            />
          </DitheredIcon>
        </div>
        <h1 className="font-pixel text-4xl font-medium tracking-tight md:text-5xl">
          Skills
        </h1>
        <p className="mt-3 max-w-md text-muted-foreground md:text-lg">
          One install gives your AI assistant full knowledge of Prototyper UI
          components, tokens, and animation patterns.
        </p>
      </div>

      {/* Install terminal */}
      <div className="mx-auto max-w-xl px-6 pt-8 pb-12 md:pt-10 md:pb-16">
        <InstallTerminal methods={installMethods} />
      </div>

      {/* Skills section */}
      <div className="mx-auto max-w-lg px-6 pb-16 sm:max-w-4xl">
        <div className="mb-5 flex items-center gap-3">
          <h2 className="text-lg font-semibold tracking-tight">
            What&apos;s Included
          </h2>
          <span className="text-xs text-muted-foreground tabular-nums">
            {skills.length}
          </span>
          <div className="h-px flex-1 bg-border" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {skills.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </div>
      </div>

      {/* More Ways to Connect */}
      <div className="mx-auto max-w-lg px-6 pb-20 sm:max-w-4xl">
        <div className="mb-5 flex items-center gap-3">
          <h2 className="text-lg font-semibold tracking-tight">
            More Ways to Connect
          </h2>
          <div className="h-px flex-1 bg-border" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            href="/docs/for-agents/mcp-server"
            className={cn(
              "flex gap-4 rounded-xl border border-border bg-surface p-5",
              "transition-[transform,box-shadow] duration-250 ease-out-fluid motion-reduce:transition-none",
              "hover-only:hover:-translate-y-0.5 hover-only:hover:shadow-[0_4px_20px_oklch(0%_0_0/0.10)]",
              "motion-safe:active:scale-[0.98] no-highlight focus-visible:focus-ring",
            )}
          >
            <DitheredIcon
              seed="mcp-server"
              grayscale
              size={40}
              className="rounded-xl"
            >
              <Cpu
                className="size-4.5 text-white drop-shadow-sm"
                aria-hidden="true"
              />
            </DitheredIcon>
            <div>
              <span className="text-sm font-semibold tracking-tight text-foreground">
                MCP Server
              </span>
              <p className="mt-1 text-[13px] text-muted-foreground">
                5 tools for any MCP-compatible client
              </p>
            </div>
          </Link>
          <Link
            href="/docs/for-agents/llms-txt"
            className={cn(
              "flex gap-4 rounded-xl border border-border bg-surface p-5",
              "transition-[transform,box-shadow] duration-250 ease-out-fluid motion-reduce:transition-none",
              "hover-only:hover:-translate-y-0.5 hover-only:hover:shadow-[0_4px_20px_oklch(0%_0_0/0.10)]",
              "motion-safe:active:scale-[0.98] no-highlight focus-visible:focus-ring",
            )}
          >
            <DitheredIcon
              seed="llm-endpoints"
              grayscale
              size={40}
              className="rounded-xl"
            >
              <FileText
                className="size-4.5 text-white drop-shadow-sm"
                aria-hidden="true"
              />
            </DitheredIcon>
            <div>
              <span className="text-sm font-semibold tracking-tight text-foreground">
                LLM Endpoints
              </span>
              <p className="mt-1 text-[13px] text-muted-foreground">
                llms.txt, llms-full.txt, and per-component endpoints
              </p>
            </div>
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}
