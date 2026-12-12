export const runtime = "nodejs";

import { createOgImage, ogImageExports } from "@/lib/og-image";

export const { alt, size, contentType } = ogImageExports("Skills");

export default async function Image() {
  return createOgImage({
    title: "Skills",
    subtitle:
      "One install gives your AI assistant full knowledge of Prototyper UI components, tokens, and animation patterns.",
    section: "Skills",
    cta: "Browse Skills →",
  });
}
