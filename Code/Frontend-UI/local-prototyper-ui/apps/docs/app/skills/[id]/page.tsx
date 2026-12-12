import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ArrowLeft, Blocks } from "lucide-react";
import { cn } from "@/lib/utils";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { DitheredIcon } from "@/components/dithered-icon";
import { skills, getSkillById, categoryIcons, getGradientHue } from "../data";
import { SkillBadge, VerifiedBadge } from "../components/skill-badge";
import { InstallTerminal } from "../components/install-terminal";
import { ToolsSection } from "../components/tools-section";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return skills.map((skill) => ({ id: skill.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const skill = getSkillById(id);
  if (!skill) return {};

  return buildMetadata({
    title: `${skill.name} — Skills`,
    description: skill.tagline,
    path: `/skills/${id}`,
  });
}

export default async function SkillDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const skill = getSkillById(id);
  if (!skill) notFound();

  const CategoryIcon = categoryIcons[skill.category] ?? Blocks;

  return (
    <div className="min-h-screen bg-background">
      <Header borderOnScroll />

      {/* Hero area with gradient glow */}
      <div className="relative overflow-hidden">
        {skill.gradient && (
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.06] dark:opacity-[0.04]"
            style={{
              background: `radial-gradient(ellipse 80% 50% at 50% 0%, ${skill.gradient.from}, transparent)`,
            }}
          />
        )}

        <div className="relative mx-auto max-w-3xl px-6 pt-8 md:pt-12">
          {/* Back link */}
          <Link
            href="/skills"
            className={cn(
              "mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground",
              "transition-colors duration-150 ease-smooth motion-reduce:transition-none",
              "hover-only:hover:text-foreground no-highlight focus-visible:focus-ring rounded-sm",
            )}
          >
            <ArrowLeft className="size-3.5" />
            All Skills
          </Link>

          {/* Header */}
          <div className="mb-10">
            {/* Icon + title */}
            <div className="flex items-start gap-4">
              <DitheredIcon
                seed={skill.id}
                hue={getGradientHue(skill.gradient)}
                size={56}
                className="rounded-2xl"
              >
                <CategoryIcon
                  className="size-6 text-white drop-shadow-sm"
                  aria-hidden="true"
                />
              </DitheredIcon>

              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="font-pixel text-3xl font-medium tracking-tight md:text-4xl">
                    {skill.name}
                  </h1>
                  {skill.verified && <VerifiedBadge />}
                  <SkillBadge status={skill.status} />
                </div>

                <p className="text-lg text-muted-foreground">{skill.tagline}</p>

                <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                  <span>v{skill.version}</span>
                  <span className="text-border">·</span>
                  {skill.author.url ? (
                    <a
                      href={skill.author.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground/70 underline decoration-border underline-offset-4 transition-colors duration-150 ease-smooth motion-reduce:transition-none hover-only:hover:decoration-muted-foreground"
                    >
                      {skill.author.name}
                    </a>
                  ) : (
                    <span>{skill.author.name}</span>
                  )}
                  <span className="text-border">·</span>
                  <span>{skill.category}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-6 pb-20">
        {/* Description */}
        <p className="mb-10 leading-relaxed text-muted-foreground">
          {skill.description}
        </p>

        {/* Install */}
        {skill.installMethods.length > 0 && (
          <div className="mb-10">
            <InstallTerminal methods={skill.installMethods} />
          </div>
        )}

        {/* Tools */}
        {skill.tools.length > 0 && (
          <div className="mb-12">
            <ToolsSection tools={skill.tools} />
          </div>
        )}

        {/* Features */}
        <section>
          <h2 className="mb-6 text-xl font-semibold tracking-tight">
            What Your AI Learns
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {skill.features.map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4"
              >
                <DitheredIcon
                  seed={feature}
                  grayscale
                  size={28}
                  className="mt-0.5 rounded-md"
                >
                  <Check
                    className="size-3 text-white drop-shadow-sm"
                    aria-hidden="true"
                  />
                </DitheredIcon>
                <span className="text-sm leading-relaxed text-foreground/80">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
