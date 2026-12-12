import {
  getAllPageSlugs,
  getPageFrontmatter,
  BASE_URL,
  SITE_URL,
} from "@/lib/get-llm-text";

export function GET() {
  const slugs = getAllPageSlugs();

  const gettingStarted = slugs.filter(
    (s) => !s.startsWith("components/") && s !== "index",
  );
  const components = slugs.filter((s) => s.startsWith("components/"));

  const lines: string[] = [
    "# Prototyper UI",
    "> The UI library with the best and most versatile design, built on Base UI, with world-class DX and LLM-friendliness.",
    "",
    "## Getting Started",
  ];

  for (const slug of gettingStarted) {
    const { title, description } = getPageFrontmatter(slug);
    lines.push(
      `- [${title}](${BASE_URL}/${slug})${description ? `: ${description}` : ""}`,
    );
  }

  lines.push("", "## Components");

  for (const slug of components) {
    const { title, description } = getPageFrontmatter(slug);
    lines.push(
      `- [${title}](${BASE_URL}/${slug})${description ? `: ${description}` : ""}`,
    );
  }

  lines.push(
    "",
    "## LLM Endpoints",
    `- [Full documentation](${SITE_URL}/llms-full.txt): All pages in a single file`,
    `- [Components only](${SITE_URL}/llms-components.txt): All components with source code`,
    `- [Single component](${SITE_URL}/llms/button): Individual component docs + source`,
    `- [compose reference](${SITE_URL}/llms-compose.txt): Complete @prototyperco/compose spec reference for AI-generated UIs`,
  );

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
