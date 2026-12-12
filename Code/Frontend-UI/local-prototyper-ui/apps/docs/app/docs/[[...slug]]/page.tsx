import { source } from "@/lib/source";
import {
  DocsPage,
  DocsBody,
  DocsTitle,
  DocsDescription,
} from "fumadocs-ui/page";
import { notFound } from "next/navigation";
import { permanentRedirect } from "next/navigation";
import { getMDXComponents } from "@/components/mdx-components";
import { ViewOptions } from "@/components/view-options";
import { buildMetadata } from "@/lib/seo";
import { buildDocsJsonLd } from "@/lib/structured-data";

export default async function Page(props: {
  params: Promise<{ slug?: string[] }>;
}) {
  const params = await props.params;
  if (params.slug?.join("/") === "introduction") {
    permanentRedirect("/docs");
  }

  const page = source.getPage(params.slug);
  if (!page) notFound();

  const MDX = page.data.body;
  const pagePath = params.slug?.length
    ? `/docs/${params.slug.join("/")}`
    : "/docs";
  const jsonLd = buildDocsJsonLd({
    title: page.data.title,
    description: page.data.description,
    path: pagePath,
    slugs: params.slug,
  });

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div style={{ viewTransitionName: "docs-content" }}>
        <div className="flex items-start justify-between gap-4 mb-2 not-prose">
          <div className="flex-1 min-w-0">
            <DocsTitle>{page.data.title}</DocsTitle>
            <DocsDescription>{page.data.description}</DocsDescription>
          </div>
          <ViewOptions />
        </div>
        <DocsBody>
          <MDX components={getMDXComponents()} />
        </DocsBody>
      </div>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return source
    .generateParams()
    .filter((params) => params.slug?.join("/") !== "introduction");
}

export async function generateMetadata(props: {
  params: Promise<{ slug?: string[] }>;
}) {
  const params = await props.params;
  if (params.slug?.join("/") === "introduction") {
    return buildMetadata({
      title: "Introduction",
      description:
        "A composable React component library built on Base UI, Tailwind CSS v4, and copy-paste source ownership.",
      path: "/docs",
    });
  }

  const page = source.getPage(params.slug);
  if (!page) notFound();
  const path = params.slug?.length ? `/docs/${params.slug.join("/")}` : "/docs";

  return buildMetadata({
    title: page.data.title,
    description: page.data.description ?? "Prototyper UI documentation.",
    path,
  });
}
