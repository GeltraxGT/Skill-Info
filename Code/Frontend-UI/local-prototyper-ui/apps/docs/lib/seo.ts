import type { Metadata } from "next";
import { OG_SIZE } from "@/lib/og-image";

const SITE_NAME = "Prototyper UI";

function normalizePath(path: string) {
  if (!path || path === "/") return "/";

  const withLeadingSlash = path.startsWith("/") ? path : `/${path}`;
  return withLeadingSlash.endsWith("/")
    ? withLeadingSlash.slice(0, -1)
    : withLeadingSlash;
}

function defaultImagePath(path: string) {
  return path === "/" ? "/opengraph-image" : `${path}/opengraph-image`;
}

export function buildMetadata({
  title,
  description,
  path,
  imagePath,
  keywords,
  robots,
}: {
  title: string;
  description: string;
  path: string;
  imagePath?: string;
  keywords?: Metadata["keywords"];
  robots?: Metadata["robots"];
}): Metadata {
  const canonicalPath = normalizePath(path);
  const socialImagePath = normalizePath(
    imagePath ?? defaultImagePath(canonicalPath),
  );

  return {
    title,
    description,
    keywords,
    robots,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url: canonicalPath,
      images: [
        {
          url: socialImagePath,
          ...OG_SIZE,
          alt: `${title} - ${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImagePath],
    },
  };
}
