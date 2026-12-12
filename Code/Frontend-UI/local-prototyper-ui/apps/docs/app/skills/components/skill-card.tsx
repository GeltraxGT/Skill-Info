"use client";

import { useState } from "react";
import Link from "next/link";
import { Blocks, Copy, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { DitheredIcon } from "@/components/dithered-icon";
import { SkillBadge, VerifiedBadge } from "./skill-badge";
import { categoryIcons, getGradientHue } from "../data";
import type { Skill } from "../types";

function CardInstallCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <div
      className="flex items-center gap-2 overflow-hidden rounded-lg bg-zinc-950 px-3 py-2 font-mono text-[11px] sm:text-xs"
      onClick={(e) => {
        e.stopPropagation();
        e.preventDefault();
      }}
    >
      <span className="select-none text-emerald-500/50">$</span>
      <span className="min-w-0 truncate text-zinc-400">{command}</span>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();
          navigator.clipboard.writeText(command);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        }}
        className={cn(
          "ml-auto hidden shrink-0 items-center gap-1 rounded-md px-1.5 py-1 text-[11px] sm:flex",
          "transition-[color] duration-150 ease-smooth motion-reduce:transition-none",
          "motion-safe:active:scale-[0.97] no-highlight",
          copied
            ? "text-emerald-400"
            : "text-zinc-500 hover-only:hover:text-zinc-300",
        )}
        aria-label="Copy install command"
      >
        {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
        <span>{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}

export function SkillCard({ skill }: { skill: Skill }) {
  const CategoryIcon = categoryIcons[skill.category] ?? Blocks;
  const shellMethod = skill.installMethods.find((m) => m.id === "shell");

  return (
    <Link
      href={`/skills/${skill.id}`}
      className={cn(
        "flex flex-col gap-4 overflow-hidden rounded-xl border border-border bg-surface p-5",
        "transition-[transform,box-shadow] duration-250 ease-out-fluid motion-reduce:transition-none",
        "hover-only:hover:-translate-y-0.5 hover-only:hover:shadow-[0_4px_20px_oklch(0%_0_0/0.10)]",
        "motion-safe:active:scale-[0.98] no-highlight focus-visible:focus-ring",
      )}
    >
      <div className="flex items-center gap-3">
        <DitheredIcon
          seed={skill.id}
          hue={getGradientHue(skill.gradient)}
          size={40}
          className="rounded-xl"
        >
          <CategoryIcon
            className="size-4.5 text-white drop-shadow-sm"
            aria-hidden="true"
          />
        </DitheredIcon>

        <div className="flex flex-col">
          <h3 className="font-semibold tracking-tight text-foreground">
            {skill.name}
          </h3>
          <span className="text-xs text-muted-foreground">
            by {skill.author.name}
          </span>
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-1.5 self-start">
          {skill.verified && <VerifiedBadge />}
          <SkillBadge status={skill.status} />
        </div>
      </div>

      <p className="text-sm leading-relaxed text-muted-foreground">
        {skill.tagline}
      </p>

      {shellMethod && <CardInstallCommand command={shellMethod.command} />}

      <div className="mt-auto flex flex-wrap gap-1.5">
        {skill.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-accent px-2 py-0.5 text-xs text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}
