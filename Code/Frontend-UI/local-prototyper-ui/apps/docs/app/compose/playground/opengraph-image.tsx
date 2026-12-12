export const runtime = "nodejs";

import { createOgImage, ogImageExports } from "@/lib/og-image";

export const { alt, size, contentType } = ogImageExports("Compose Playground");

export default async function Image() {
  return createOgImage({
    title: "Compose Playground",
    subtitle:
      "Interactive playground for building and testing Compose UI specs.",
    section: "Compose",
    cta: "Open Playground →",
  });
}
