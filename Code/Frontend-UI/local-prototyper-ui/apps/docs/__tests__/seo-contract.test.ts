import { describe, expect, it, vi } from "vitest";
import { buildMetadata } from "../lib/seo";
import robots from "../app/robots";
import sitemap from "../app/sitemap";
import { metadata as designMetadata } from "../app/design/layout";
import { metadata as galleryMetadata } from "../app/gallery/layout";
import { metadata as previewMetadata } from "../app/preview/layout";
import { buildDocsJsonLd, buildHomeJsonLd } from "../lib/structured-data";

const sourceMock = vi.hoisted(() => ({
  getPages: vi.fn(() => [
    { slugs: ["components", "button"], url: "/docs/components/button" },
    { slugs: ["installation"], url: "/docs/installation" },
    { slugs: ["introduction"], url: "/docs/introduction" },
    { slugs: ["components", "input"], url: "/docs/components/input" },
  ]),
}));

vi.mock("@/lib/source", () => ({
  source: sourceMock,
}));

describe("buildMetadata", () => {
  it("normalizes canonical and social image paths", () => {
    const metadata = buildMetadata({
      title: "Button",
      description: "A versatile button component",
      path: "docs/components/button/",
    });
    const openGraphImages = metadata.openGraph?.images as
      | Array<{ url: string }>
      | undefined;
    const twitterImages = metadata.twitter?.images as string[] | undefined;

    expect(metadata.alternates?.canonical).toBe("/docs/components/button");
    expect(metadata.openGraph?.url).toBe("/docs/components/button");
    expect(openGraphImages?.[0]?.url).toBe(
      "/docs/components/button/opengraph-image",
    );
    expect(twitterImages?.[0]).toBe("/docs/components/button/opengraph-image");
  });

  it("respects custom image paths and robots overrides", () => {
    const metadata = buildMetadata({
      title: "Redirecting",
      description: "Redirecting to the Design workspace.",
      path: "/preview",
      imagePath: "/design/opengraph-image",
      robots: {
        index: false,
        follow: false,
      },
    });
    const openGraphImages = metadata.openGraph?.images as
      | Array<{ url: string }>
      | undefined;

    expect(metadata.alternates?.canonical).toBe("/preview");
    expect(openGraphImages?.[0]?.url).toBe("/design/opengraph-image");
    expect(metadata.robots).toEqual({
      index: false,
      follow: false,
    });
  });
});

describe("docs metadata layouts", () => {
  it("exposes the expected metadata for the design and gallery routes", () => {
    const designOpenGraphImages = designMetadata.openGraph?.images as
      | Array<{ url: string }>
      | undefined;
    const designTwitterImages = designMetadata.twitter?.images as
      | string[]
      | undefined;
    const galleryOpenGraphImages = galleryMetadata.openGraph?.images as
      | Array<{ url: string }>
      | undefined;
    const galleryTwitterImages = galleryMetadata.twitter?.images as
      | string[]
      | undefined;

    expect(designMetadata.alternates?.canonical).toBe("/design");
    expect(designOpenGraphImages?.[0]?.url).toBe("/design/opengraph-image");
    expect(designTwitterImages?.[0]).toBe("/design/opengraph-image");

    expect(galleryMetadata.alternates?.canonical).toBe("/gallery");
    expect(galleryOpenGraphImages?.[0]?.url).toBe("/gallery/opengraph-image");
    expect(galleryTwitterImages?.[0]).toBe("/gallery/opengraph-image");
  });

  it("keeps the preview route non-indexable while canonicalizing to design", () => {
    const previewOpenGraphImages = previewMetadata.openGraph?.images as
      | Array<{ url: string }>
      | undefined;

    expect(previewMetadata.alternates?.canonical).toBe("/design");
    expect(previewOpenGraphImages?.[0]?.url).toBe("/design/opengraph-image");
    expect(previewMetadata.robots).toEqual({
      index: false,
      follow: false,
    });
  });
});

describe("robots", () => {
  it("protects API and redirect routes while pointing to sitemap.xml", () => {
    expect(robots()).toEqual({
      rules: {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/r/", "/*?connect=*"],
      },
      sitemap: "https://prototyper-ui.com/sitemap.xml",
    });
  });
});

describe("structured data", () => {
  it("keeps SoftwareApplication schema scoped to the homepage", () => {
    const homeTypes = buildHomeJsonLd().map((item) => item["@type"]);
    const docsTypes = buildDocsJsonLd({
      title: "Button",
      description: "A versatile button component.",
      path: "/docs/components/button",
      slugs: ["components", "button"],
    }).map((item) => item["@type"]);

    expect(homeTypes).toContain("WebSite");
    expect(homeTypes).toContain("Organization");
    expect(homeTypes).toContain("SoftwareApplication");
    expect(docsTypes).toEqual(["TechArticle", "BreadcrumbList"]);
  });
});

describe("sitemap", () => {
  it("emits static pages first and applies component-specific priorities", () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);

    expect(urls.slice(0, 3)).toEqual([
      "https://prototyper-ui.com",
      "https://prototyper-ui.com/gallery",
      "https://prototyper-ui.com/design",
    ]);
    expect(entries).toHaveLength(14);
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls).not.toContain("https://prototyper-ui.com/docs/introduction");

    const buttonEntry = entries.find((entry) =>
      entry.url.endsWith("/docs/components/button"),
    );
    const installationEntry = entries.find((entry) =>
      entry.url.endsWith("/docs/installation"),
    );

    expect(buttonEntry?.priority).toBe(0.9);
    expect(installationEntry?.priority).toBe(0.7);
    for (const entry of entries) {
      expect(entry.lastModified).toBeInstanceOf(Date);
    }
  });

  it("uses stable file-backed lastModified values instead of the current time", () => {
    vi.useFakeTimers();

    try {
      const readLastModifiedTimes = () =>
        sitemap().map((entry) =>
          entry.lastModified instanceof Date
            ? entry.lastModified.getTime()
            : new Date(entry.lastModified ?? 0).getTime(),
        );

      vi.setSystemTime(new Date("2030-01-01T00:00:00.000Z"));
      const first = readLastModifiedTimes();

      vi.setSystemTime(new Date("2040-01-01T00:00:00.000Z"));
      const second = readLastModifiedTimes();

      expect(second).toEqual(first);
    } finally {
      vi.useRealTimers();
    }
  });
});
