import { getAllPageSlugs, getLLMText, BASE_URL } from "@/lib/get-llm-text";

export function GET() {
  const slugs = getAllPageSlugs();
  const sections: string[] = [];
  const skippedSlugs: string[] = [];

  for (const slug of slugs) {
    try {
      const text = getLLMText(slug === "index" ? "index" : slug);
      const url = slug === "index" ? BASE_URL : `${BASE_URL}/${slug}`;
      sections.push(`<page url="${url}" slug="${slug}">\n${text}\n</page>`);
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      console.warn(`[llms-full.txt] Failed to process ${slug}: ${msg}`);
      skippedSlugs.push(slug);
    }
  }

  const preamble = [
    "# Prototyper UI — Full Documentation",
    "",
    "> Composable React component library built on Base UI primitives. Tailwind CSS v4, OKLCH design tokens, shadcn-compatible.",
    "> Tech stack: React 19, Next.js 15, Tailwind CSS v4, Base UI, TypeScript.",
    "> Install components via: bunx @prototyperco/cli add {component} (or: pnpm dlx shadcn@latest add https://prototyper-ui.com/r/{component}.json)",
    "",
  ].join("\n");

  const text = preamble + sections.join("\n\n");
  const headers: Record<string, string> = {
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
  };
  if (skippedSlugs.length > 0) {
    headers["X-Skipped-Pages"] = skippedSlugs.join(", ");
  }

  return new Response(text, { headers });
}
