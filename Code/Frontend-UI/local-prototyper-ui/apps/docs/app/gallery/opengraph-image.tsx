export const runtime = "nodejs";

import { createOgImage, ogImageExports } from "@/lib/og-image";

export const { alt, size, contentType } = ogImageExports("Component Gallery");

export default async function Image() {
  return createOgImage({
    title: "Component Gallery",
    subtitle:
      "Browse all Prototyper UI components rendered live — buttons, forms, overlays, navigation, and more.",
    section: "Gallery",
    cta: "View All Examples →",
  });
}
