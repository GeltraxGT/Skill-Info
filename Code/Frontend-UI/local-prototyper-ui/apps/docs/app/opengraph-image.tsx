export const runtime = "nodejs";

import { createOgImage, ogImageExports } from "@/lib/og-image";

export const { alt, size, contentType } = ogImageExports("Prototyper UI");

export default async function Image() {
  return createOgImage({
    title: "Prototyper UI",
    subtitle:
      "Beautiful, accessible components built on Base UI. Copy-paste into your project.",
    cta: "Browse Components →",
  });
}
