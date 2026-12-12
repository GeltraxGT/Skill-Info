export const runtime = "nodejs";

import { createOgImage, ogImageExports } from "@/lib/og-image";

export const { alt, size, contentType } = ogImageExports("Design");

export default async function Image() {
  return createOgImage({
    title: "Design Workspace",
    subtitle:
      "AI-powered design workspace with live preview, theme controls, and agent-driven UI generation.",
    section: "Design",
    cta: "Open Workspace →",
  });
}
