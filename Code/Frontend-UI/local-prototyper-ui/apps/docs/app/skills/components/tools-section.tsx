import { List, FileText, Code, Palette } from "lucide-react";
import { cn } from "@/lib/utils";
import { DitheredIcon } from "@/components/dithered-icon";
import type { SkillTool } from "../types";

const toolIcons: Record<string, React.ElementType> = {
  list: List,
  docs: FileText,
  source: Code,
  theme: Palette,
};

function ToolCard({ tool }: { tool: SkillTool }) {
  const Icon = toolIcons[tool.name] ?? Code;
  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-xl border border-border bg-surface p-5",
        "transition-[transform,box-shadow] duration-250 ease-out-fluid motion-reduce:transition-none",
        "hover-only:hover:-translate-y-0.5 hover-only:hover:shadow-[0_4px_20px_oklch(0%_0_0/0.10)]",
      )}
    >
      <div className="flex items-start gap-3.5">
        <DitheredIcon
          seed={tool.name}
          grayscale
          size={36}
          className="rounded-lg"
        >
          <Icon
            className="size-3.5 text-white drop-shadow-sm"
            aria-hidden="true"
          />
        </DitheredIcon>
        <div className="flex flex-col gap-1 pt-0.5">
          <span className="text-sm font-semibold tracking-tight text-foreground">
            {tool.name}
          </span>
          <p className="text-[13px] leading-relaxed text-muted-foreground">
            {tool.description}
          </p>
        </div>
      </div>

      {/* Usage in a mini terminal */}
      <div className="rounded-lg bg-zinc-950 px-3 py-2 font-mono text-xs text-zinc-400">
        <span className="select-none text-emerald-500/40">$ </span>
        <span className="text-zinc-300">{tool.usage}</span>
      </div>
    </div>
  );
}

export function ToolsSection({ tools }: { tools: SkillTool[] }) {
  if (tools.length === 0) return null;

  return (
    <section>
      <h2 className="mb-6 text-xl font-semibold tracking-tight">Scripts</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {tools.map((tool) => (
          <ToolCard key={tool.name} tool={tool} />
        ))}
      </div>
    </section>
  );
}
