const SITE_URL = "https://prototyper-ui.com";
const SITE_NAME = "Prototyper UI";

export const rootDescription =
  "Beautiful, accessible React components built on Base UI. Copy-paste into your project. Tailwind CSS v4, dark mode, LLM-friendly.";

export function buildHomeJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      description: rootDescription,
      inLanguage: "en-US",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/opengraph-image`,
      sameAs: ["https://github.com/PrototyperAI/prototyper-ui"],
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#software`,
      name: SITE_NAME,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Any",
      url: SITE_URL,
      codeRepository: "https://github.com/PrototyperAI/prototyper-ui",
      description: rootDescription,
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },
  ];
}

export function buildDocsJsonLd({
  title,
  description,
  path,
  slugs,
}: {
  title: string;
  description?: string;
  path: string;
  slugs?: string[];
}) {
  const pageUrl = `${SITE_URL}${path}`;
  const breadcrumbs = [
    { name: "Home", item: SITE_URL },
    { name: "Docs", item: `${SITE_URL}/docs` },
    ...(slugs ?? []).map((slug, index, all) => ({
      name: slug
        .split("-")
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" "),
      item: `${SITE_URL}/docs/${all.slice(0, index + 1).join("/")}`,
    })),
  ];

  const organization = {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/opengraph-image`,
    },
  };

  return [
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: title,
      ...(description ? { description } : {}),
      url: pageUrl,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": pageUrl,
      },
      author: organization,
      publisher: organization,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((breadcrumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: breadcrumb.name,
        item: breadcrumb.item,
      })),
    },
  ];
}
