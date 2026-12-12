export const runtime = "nodejs";

import { createOgImage, ogImageExports } from "@/lib/og-image";

export const { alt, size, contentType } = ogImageExports("Theme Builder");

export default async function Image() {
  return createOgImage({
    title: "Theme Builder",
    subtitle:
      "Create custom themes with the interactive OKLCH color picker. Export CSS tokens for your project.",
    section: "Themes",
    cta: "Build Your Theme →",
  });
}
