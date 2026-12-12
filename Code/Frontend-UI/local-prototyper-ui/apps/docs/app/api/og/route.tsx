import { type NextRequest } from "next/server";
import { createOgImage } from "@/lib/og-image";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const title = searchParams.get("title") || "Documentation";
  const subtitle = searchParams.get("subtitle") || undefined;
  const section = searchParams.get("section") || undefined;

  return createOgImage({ title, subtitle, section, cta: "Read the Docs →" });
}
