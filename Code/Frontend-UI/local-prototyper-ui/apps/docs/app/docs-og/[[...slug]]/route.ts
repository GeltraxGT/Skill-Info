import { notFound } from "next/navigation";
import { source } from "@/lib/source";
import { createOgImage } from "@/lib/og-image";

export const runtime = "nodejs";

function getSection(slug?: string[]) {
  if (!slug?.length) return "Docs";
  if (slug[0] === "components") return "Components";
  return slug[0].charAt(0).toUpperCase() + slug[0].slice(1);
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug?: string[] }> },
) {
  const { slug } = await context.params;
  const page = source.getPage(slug);
  if (!page) notFound();

  return createOgImage({
    title: page.data.title,
    subtitle: page.data.description,
    section: getSection(slug),
    cta: "Read the Docs ->",
  });
}
