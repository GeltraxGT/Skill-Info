import {
  getComponentNames,
  getLLMComponentText,
  BASE_URL,
} from "@/lib/get-llm-text";

export function GET() {
  const names = getComponentNames();
  const sections: string[] = [];
  const skippedSlugs: string[] = [];

  for (const name of names) {
    try {
      const text = getLLMComponentText(name);
      sections.push(
        `<component name="${name}" url="${BASE_URL}/components/${name}">\n${text}\n</component>`,
      );
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      console.warn(`[llms-components.txt] Failed to process ${name}: ${msg}`);
      skippedSlugs.push(name);
    }
  }

  const preamble = [
    "# Prototyper UI — Component Reference",
    "",
    "> Each component below includes documentation, full TypeScript source, and usage examples.",
    "> Install: bunx @prototyperco/cli add {component} (or: pnpm dlx shadcn@latest add https://prototyper-ui.com/r/{component}.json)",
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
