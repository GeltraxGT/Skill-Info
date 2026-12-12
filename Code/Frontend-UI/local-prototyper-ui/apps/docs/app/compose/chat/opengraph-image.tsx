export const runtime = "nodejs";

import { createOgImage, ogImageExports } from "@/lib/og-image";

export const { alt, size, contentType } = ogImageExports("Compose Chat");

export default async function Image() {
  return createOgImage({
    title: "Compose Chat",
    subtitle: "Chat interface for generating UI with AI using Compose specs.",
    section: "Compose",
    cta: "Start Chatting →",
  });
}
