import {
  getComponentNames,
  getLLMComponentText,
  getLLMText,
  getAllPageSlugs,
} from "@/lib/get-llm-text";

export function generateStaticParams() {
  return getComponentNames().map((name) => ({ slug: [name] }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string[] }> },
) {
  const { slug: slugParts } = await params;
  const fullSlug = slugParts.join("/");
  const componentNames = getComponentNames();

  // Single-segment slug matching a component name → include full source + examples
  const isComponent =
    slugParts.length === 1 && componentNames.includes(fullSlug);

  // Multi-segment like "components/button" → also serve as component
  const isComponentsPath =
    slugParts.length === 2 &&
    slugParts[0] === "components" &&
    componentNames.includes(slugParts[1]);

  try {
    let text: string;
    if (isComponent) {
      text = getLLMComponentText(fullSlug);
    } else if (isComponentsPath) {
      text = getLLMComponentText(slugParts[1]);
    } else {
      text = getLLMText(fullSlug);
    }

    return new Response(text, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch {
    // Not found — return helpful error
    if (isComponent || isComponentsPath) {
      return new Response(
        `Component "${fullSlug}" not found.\n\nAvailable components:\n${componentNames.map((n) => `- ${n}`).join("\n")}`,
        {
          status: 404,
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        },
      );
    }

    const allSlugs = getAllPageSlugs();
    return new Response(
      `Page "${fullSlug}" not found.\n\nAvailable pages:\n${allSlugs.map((s) => `- ${s}`).join("\n")}`,
      {
        status: 404,
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      },
    );
  }
}
