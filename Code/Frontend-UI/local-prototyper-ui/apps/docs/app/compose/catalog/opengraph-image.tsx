export const runtime = "nodejs";

import { createOgImage, ogImageExports } from "@/lib/og-image";

export const { alt, size, contentType } = ogImageExports("Compose Catalog");

export default async function Image() {
  return createOgImage({
    title: "Compose Catalog",
    subtitle:
      "Browse all available Compose components with props, events, and live previews.",
    section: "Compose",
    cta: "Browse Components →",
  });
}
